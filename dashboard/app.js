(function () {
  'use strict';

  /* ---------- Constantes ---------- */

  const STORAGE_KEY = 'fyc-lab-progress-v1';
  const LETTERS = ['a', 'b', 'c', 'd'];
  const DECISIONS = ['NOTHING', 'CONSULT', 'ESCALATE'];
  const CHECKPOINT_MIN = 10;
  const FICHE_FIELDS = [
    { id: 'faits', label: 'Faits', help: "Ce que l'alerte dit, sans interprétation.", rows: 3, min: 10 },
    { id: 'contexte', label: 'Contexte', help: 'Asset, identité, heure, baseline.', rows: 3, min: 10 },
    { id: 'hypothese', label: 'Hypothèse attaquant', help: "Si c'était une attaque, que chercherait-elle à faire ?", rows: 2, min: 10 },
    { id: 'attack', label: 'ATT&CK (si pertinent)', help: 'Numéro ou nom. Laisse vide si aucune technique ne se dégage.', rows: 1, min: 0 },
    { id: 'decision', label: 'Décision' },
    { id: 'pourquoi', label: 'Pourquoi', help: '3 à 5 lignes : relie les faits et le contexte à ta décision.', rows: 5, min: 40 },
    { id: 'suite', label: 'Ce que tu ferais juste après', help: 'Une action concrète, faisable en quelques minutes.', rows: 2, min: 10 }
  ];

  /* ---------- Données et état ---------- */

  const data = { videos: [], topics: {}, missions: [], rule: '', sample: '', sources: { videos: {}, missions: {} } };
  let review = null; // Session « revoir mes erreurs » (en mémoire seulement)
  let state = emptyState();
  let storageOk = true;

  const main = document.getElementById('main');
  const nav = document.getElementById('nav');
  const sideProgress = document.getElementById('side-progress');
  const toastEl = document.getElementById('toast');

  function emptyState() {
    return { version: 1, prenom: '', quiz: {}, missions: {} };
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && raw.version === 1) return Object.assign(emptyState(), raw);
    } catch (err) {
      console.warn('Progression illisible, on repart de zéro.', err);
    }
    return emptyState();
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageOk = true;
    } catch (err) {
      if (storageOk) toast('Ton navigateur bloque la sauvegarde. Exporte ton travail avant de fermer.');
      storageOk = false;
    }
  }

  function quizState(vid) {
    if (!state.quiz[vid]) state.quiz[vid] = { pos: 0, answers: {}, done: false, best: null, bestAnswers: null };
    return state.quiz[vid];
  }

  function missionState(mid) {
    if (!state.missions[mid]) state.missions[mid] = { values: {}, checks: {}, submitted: {}, self: {} };
    return state.missions[mid];
  }

  /* ---------- Outils DOM ---------- */

  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([key, value]) => {
      if (value === null || value === undefined || value === false) return;
      if (key === 'class') el.className = value;
      else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else if (key === 'value') el.value = value;
      else if (value === true) el.setAttribute(key, '');
      else el.setAttribute(key, value);
    });
    append(el, children);
    return el;
  }

  function append(el, children) {
    children.flat(Infinity).forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    });
  }

  // Espaces insécables de la typographie française.
  function fr(text) {
    return text.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  }

  // Mini-balisage des fichiers de données : `code`, **gras**, [lien](url).
  function rich(text) {
    const out = [];
    const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\((https:\/\/[^)]+)\)/g;
    let last = 0;
    let match;
    const source = fr(text);
    while ((match = re.exec(source))) {
      if (match.index > last) out.push(source.slice(last, match.index));
      if (match[1]) out.push(h('code', {}, match[1]));
      else if (match[2]) out.push(h('strong', {}, match[2]));
      else out.push(h('a', { href: match[4], target: '_blank', rel: 'noopener' }, match[3]));
      last = re.lastIndex;
    }
    if (last < source.length) out.push(source.slice(last));
    return out;
  }

  let toastTimer = null;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function confirmDialog(title, text, okLabel, onOk) {
    const dialog = document.getElementById('confirm');
    const ok = document.getElementById('confirm-ok');
    const cancel = document.getElementById('confirm-cancel');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-text').textContent = text;
    ok.textContent = okLabel;
    ok.onclick = () => { dialog.close(); onOk(); };
    cancel.onclick = () => dialog.close();
    dialog.showModal();
    cancel.focus();
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast('Copié dans le presse-papiers.');
    } catch (err) {
      const area = h('textarea', { class: 'offscreen', value: text });
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      toast(ok ? 'Copié dans le presse-papiers.' : 'Copie impossible : sélectionne le texte à la main.');
    }
  }

  function download(filename, text, mime) {
    const url = URL.createObjectURL(new Blob([text], { type: mime + ';charset=utf-8' }));
    const link = h('a', { href: url, download: filename });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(filename + ' téléchargé.');
  }

  function meter(value, max, label) {
    const pct = max ? Math.round((value / max) * 100) : 0;
    const bar = h('span', {});
    bar.style.width = pct + '%';
    return h('div', {
      class: 'meter', role: 'progressbar', 'aria-label': label,
      'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': value
    }, bar);
  }

  /* ---------- Calculs de progression : quiz ---------- */

  function correctCount(video, answers) {
    return video.questions.filter((q) => answers && answers[q.id] === q.answer).length;
  }

  function shownAnswers(vid) {
    const qs = quizState(vid);
    return qs.bestAnswers || qs.answers;
  }

  function videoStatus(video) {
    const qs = quizState(video.id);
    if (qs.best !== null) return 'done';
    return Object.keys(qs.answers).length ? 'progress' : 'new';
  }

  function videoScore(video) {
    return correctCount(video, shownAnswers(video.id));
  }

  function quizTotals() {
    let score = 0;
    let total = 0;
    let done = 0;
    data.videos.forEach((video) => {
      score += videoScore(video);
      total += video.questions.length;
      if (videoStatus(video) === 'done') done += 1;
    });
    return { score, total, done };
  }

  function missedQuestions() {
    return data.videos.flatMap((video) => {
      const answers = shownAnswers(video.id);
      return video.questions
        .filter((q) => answers[q.id] && answers[q.id] !== q.answer)
        .map((q) => ({ video, q }));
    });
  }

  /* ---------- Calculs de progression : missions ---------- */

  const text = (ms, id) => String(ms.values[id] || '').trim();
  const fpKey = (block, index) => block.id + '.' + index;
  const ficheKey = (block, field) => block.id + '.' + field;

  function fpValues(ms, id) {
    return Object.keys(ms.values)
      .filter((key) => key.startsWith(id + '.'))
      .sort()
      .map((key) => text(ms, key))
      .filter(Boolean);
  }

  function lineCount(value) {
    return value ? value.split('\n').filter((line) => line.trim()).length : 0;
  }

  function sigmaIsClean(output) {
    return /found 0 errors/i.test(output) && /no validation issues found/i.test(output);
  }

  // Liste des éléments obligatoires d'un bloc : [{ label, ok }].
  function requirements(block, ms) {
    switch (block.type) {
      case 'checks':
        return block.items.filter((item) => !item.optional)
          .map((item) => ({ label: item.label, ok: !!ms.checks[block.id + '.' + item.id] }));
      case 'field': {
        if (block.optional) return [];
        const value = text(ms, block.id);
        const ok = value.length >= (block.min || 1) &&
          (!block.pattern || new RegExp(block.pattern, 'i').test(value)) &&
          (!block.maxLines || lineCount(value) <= block.maxLines);
        return [{ label: block.label, ok }];
      }
      case 'checkpoint':
        return [{ label: block.title, ok: !!ms.submitted[block.id] }];
      case 'http':
        return [{ label: 'Code HTTP 401 ou 403 obtenu', ok: ['401', '403'].includes(text(ms, block.id)) }];
      case 'evidence':
        return [{ label: 'Evidence JSON validée', ok: !!ms.submitted[block.id] }];
      case 'canvas':
        return block.fields.map((field) => ({
          label: 'Canevas : ' + field.key, ok: text(ms, block.id + '.' + field.id).length >= 5
        }));
      case 'choice':
        return [{ label: block.label, ok: !!text(ms, block.id) }];
      case 'fplist':
        return [{ label: 'Au moins ' + block.min + ' faux positifs', ok: fpValues(ms, block.id).length >= block.min }];
      case 'sigma':
        return [{ label: 'sigma check sans erreur', ok: sigmaIsClean(text(ms, block.id)) }];
      case 'fiche':
        return [{ label: 'Fiche validée', ok: !!ms.submitted[block.id] }];
      case 'p': case 'list': case 'table': case 'code': case 'callout': case 'details':
      case 'sample': case 'rule': case 'prenom': case 'mentor': case 'export':
        return [];
      default:
        throw new Error('Type de bloc inconnu : ' + block.type);
    }
  }

  function stepRequirements(step, ms) {
    return step.blocks.flatMap((block) => requirements(block, ms));
  }

  function stepLocked(step, ms) {
    return (step.requires || []).some((id) => !ms.submitted[id]);
  }

  function stepDone(step, ms) {
    const reqs = stepRequirements(step, ms);
    if (!reqs.length) return !stepLocked(step, ms) && !!ms.checks['seen.' + step.id];
    return reqs.every((req) => req.ok);
  }

  function missionProgress(mission) {
    const ms = missionState(mission.id);
    const reqs = mission.steps.flatMap((step) => stepRequirements(step, ms));
    const ok = reqs.filter((req) => req.ok).length;
    const started = ok > 0 || Object.values(ms.values).some((value) => value !== data.sample && String(value).trim());
    return { ok, total: reqs.length, done: ok === reqs.length, started };
  }

  function resumeStep(mission) {
    const ms = missionState(mission.id);
    const step = mission.steps.find((item) => !stepLocked(item, ms) && !stepDone(item, ms));
    return (step || mission.steps[mission.steps.length - 1]).id;
  }

  /* ---------- Navigation ---------- */

  function route() {
    return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  }

  function renderChrome() {
    const parts = route();
    const section = parts[0] || 'home';
    const link = (href, label, current, extra) =>
      h('a', { href, 'aria-current': current ? 'page' : null }, h('span', {}, label), extra);
    const totals = quizTotals();
    const doneMissions = data.missions.filter((m) => missionProgress(m).done).length;

    nav.replaceChildren(
      link('#/', 'Accueil', section === 'home'),
      link('#/quiz', 'Quiz', section === 'quiz', h('span', { class: 'count' }, totals.done + '/' + data.videos.length)),
      link('#/missions', 'Missions', section === 'missions' || section === 'mission',
        h('span', { class: 'count' }, doneMissions + '/' + data.missions.length)),
      h('div', { class: 'subnav' }, data.missions.map((m) =>
        h('a', { href: '#/mission/' + m.id, 'aria-current': section === 'mission' && parts[1] === m.id ? 'true' : null },
          m.num + '. ' + m.short)))
    );

    sideProgress.replaceChildren(
      h('p', {}, h('strong', {}, totals.score), ' / ' + totals.total + ' au quiz'),
      meter(totals.score, totals.total, 'Score aux quiz')
    );
  }

  function render(options) {
    const opts = options || {};
    const parts = route();
    const scroll = window.scrollY;
    let view;
    switch (parts[0]) {
      case undefined: view = homeView(); break;
      case 'quiz': view = parts[1] ? quizPlayerView(parts[1]) : quizListView(); break;
      case 'missions': view = missionListView(); break;
      case 'erreurs': view = reviewView(); break;
      case 'mission': view = missionView(parts[1], parts[2]); break;
      default: view = notFoundView();
    }
    main.replaceChildren(view);
    renderChrome();
    const heading = main.querySelector('h1');
    document.title = (parts.length && heading ? heading.textContent + ' · ' : '') + 'FYC — Lab Detection Engineering';
    if (opts.keepScroll) window.scrollTo(0, scroll);
    else window.scrollTo(0, 0);
    if (opts.focus) {
      const target = opts.focus === '#main' ? main : main.querySelector(opts.focus);
      if (target) target.focus({ preventScroll: !!opts.keepScroll });
    }
  }

  function notFoundView() {
    return h('section', {},
      h('h1', {}, 'Page introuvable'),
      h('p', {}, 'Ce lien ne correspond à aucun quiz ni à aucune mission.'),
      h('a', { class: 'btn primary', href: '#/' }, "Retour à l'accueil"));
  }

  /* ---------- Accueil ---------- */

  function matrix() {
    return h('div', { class: 'matrix' }, data.videos.map((video) => {
      const answers = shownAnswers(video.id);
      const score = videoScore(video);
      return h('a', {
        class: 'matrix-col', href: '#/quiz/' + video.id,
        'aria-label': video.id + ', ' + video.title + ' : ' + score + ' sur ' + video.questions.length
      },
      h('span', { class: 'cells', 'aria-hidden': 'true' }, video.questions.map((q) => {
        const given = answers[q.id];
        return h('i', { class: !given ? '' : given === q.answer ? 'ok' : 'bad' });
      })),
      h('span', { class: 'matrix-id', 'aria-hidden': 'true' }, video.id));
    }));
  }

  function nextAction() {
    const inProgress = data.videos.find((video) => videoStatus(video) === 'progress');
    if (inProgress) return { href: '#/quiz/' + inProgress.id, label: 'Reprendre le quiz ' + inProgress.id };
    const activeMission = data.missions.find((m) => missionProgress(m).started && !missionProgress(m).done);
    if (activeMission) return { href: '#/mission/' + activeMission.id, label: 'Reprendre la mission ' + activeMission.num };
    const fresh = data.videos.find((video) => videoStatus(video) === 'new');
    if (fresh) return { href: '#/quiz/' + fresh.id, label: 'Commencer le quiz ' + fresh.id };
    const mission = data.missions.find((m) => !missionProgress(m).done);
    if (mission) return { href: '#/mission/' + mission.id, label: 'Commencer la mission ' + mission.num };
    return { href: '#/quiz', label: 'Revoir mes quiz' };
  }

  function statusTag(kind) {
    switch (kind) {
      case 'done': return h('span', { class: 'tag ok' }, 'Terminé');
      case 'progress': return h('span', { class: 'tag warn' }, 'En cours');
      case 'new': return h('span', { class: 'tag' }, 'À commencer');
      default: throw new Error('Statut inconnu : ' + kind);
    }
  }

  function missionStatus(progress) {
    return progress.done ? 'done' : progress.started ? 'progress' : 'new';
  }

  function homeView() {
    const totals = quizTotals();
    const next = nextAction();
    return h('div', { class: 'home' },
      h('header', { class: 'page-head' },
        h('h1', {}, 'FYC — Lab Detection Engineering'),
        h('p', { class: 'lead' }, 'Quatorze quiz pour vérifier ce que tu as retenu, puis trois missions pour le mettre en pratique : lancer un SIEM, écrire une détection, trier des alertes.'),
        h('a', { class: 'btn primary', href: next.href }, next.label)),

      h('section', { class: 'panel' },
        h('div', { class: 'panel-head' },
          h('h2', {}, 'Tes quiz'),
          h('p', { class: 'bigscore' }, h('strong', {}, totals.score), ' / ' + totals.total)),
        matrix(),
        h('p', { class: 'legend' },
          h('span', {}, h('i', { class: 'ok' }), 'Juste'),
          h('span', {}, h('i', { class: 'bad' }), 'À revoir'),
          h('span', {}, h('i', {}), 'Pas encore répondu'))),

      overview(),

      h('section', {},
        h('h2', {}, 'Parcours conseillé'),
        h('ol', { class: 'path' },
          h('li', {},
            h('div', {},
              h('h3', {}, h('a', { href: '#/quiz' }, 'Un quiz après chaque vidéo')),
              h('p', {}, 'Regarde la vidéo, puis fais son quiz dans la foulée. 4 ou 5 questions à chaque fois.')),
            h('div', { class: 'path-state' },
              h('span', {}, totals.done + ' / ' + data.videos.length + ' quiz'),
              meter(totals.done, data.videos.length, 'Quiz terminés'))),
          data.missions.map((mission) => {
            const progress = missionProgress(mission);
            return h('li', {},
              h('div', {},
                h('h3', {}, h('a', { href: '#/mission/' + mission.id }, 'Mission ' + mission.num + ' : ' + mission.title)),
                h('p', {}, mission.goal),
                videoPrereqs(mission)),
              h('div', { class: 'path-state' },
                h('span', {}, progress.ok + ' / ' + progress.total + ' éléments'),
                meter(progress.ok, progress.total, 'Progression de la mission ' + mission.num)));
          }))),

      h('section', { class: 'reset' },
        h('p', {}, 'Ta progression est enregistrée dans ce navigateur, sur cette machine uniquement.'),
        h('button', {
          type: 'button', class: 'btn danger', id: 'reset',
          onclick: () => confirmDialog(
            'Effacer toute ta progression ?',
            'Tes réponses aux quiz, tes fiches et tes notes de mission seront supprimées de ce navigateur. Exporte ton travail avant si tu veux le garder.',
            'Tout effacer',
            () => { state = emptyState(); save(); render(); toast('Progression effacée.'); })
        }, 'Réinitialiser la progression')));
  }

  function videoPrereqs(mission) {
    return h('p', { class: 'prereq' }, 'Vidéos à voir avant : ',
      mission.videos.map((vid, index) => {
        const video = data.videos.find((item) => item.id === vid);
        const done = videoStatus(video) === 'done';
        return [index ? ', ' : '', h('a', { href: '#/quiz/' + vid }, vid + ' ' + video.title), done ? ' (quiz fait)' : ''];
      }));
  }

  /* ---------- Sources dans le dépôt ---------- */

  function sourcePath(label, path) {
    return path ? h('span', { class: 'source' }, label + ' : ', h('code', {}, path)) : null;
  }

  function videoSources(vid) {
    const src = data.sources.videos[vid];
    if (!src) return null;
    return h('p', { class: 'sources' }, 'Dans le dépôt : ',
      sourcePath('sous-titres', src.srt), src.srt && src.script ? ' · ' : '', sourcePath('script', src.script));
  }

  function missionSources(mid) {
    const path = data.sources.missions[mid];
    return path ? h('p', { class: 'sources' }, 'Dossier de l\'exercice : ', h('code', {}, path)) : null;
  }

  /* ---------- Vue d'ensemble ---------- */

  function overview() {
    const totals = quizTotals();
    const doneMissions = data.missions.filter((m) => missionProgress(m).done).length;
    const missed = missedQuestions().length;
    const stat = (value, label) => h('div', { class: 'stat' }, h('strong', {}, value), h('span', {}, label));
    return h('section', { class: 'panel overview', 'aria-labelledby': 'overview-title' },
      h('h2', { id: 'overview-title' }, "Vue d'ensemble"),
      h('div', { class: 'stats' },
        stat(totals.done + ' / ' + data.videos.length, 'quiz terminés'),
        stat(totals.score + ' / ' + totals.total, 'bonnes réponses'),
        stat(doneMissions + ' / ' + data.missions.length, 'missions terminées'),
        stat(String(missed), 'erreurs à revoir')),
      h('div', { class: 'table-wrap' }, h('table', { class: 'scores' },
        h('caption', { class: 'sr-only' }, 'Score par vidéo'),
        h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Vidéo'), h('th', { scope: 'col' }, 'Statut'), h('th', { scope: 'col' }, 'Score'))),
        h('tbody', {}, data.videos.map((video) => {
          const status = videoStatus(video);
          return h('tr', {},
            h('th', { scope: 'row' }, h('a', { href: '#/quiz/' + video.id }, video.id + ' ' + video.title)),
            h('td', {}, statusTag(status)),
            h('td', {}, status === 'new' ? '—' : videoScore(video) + ' / ' + video.questions.length));
        })))),
      missed ? h('a', { class: 'btn', href: '#/erreurs' }, 'Revoir mes erreurs (' + missed + ')') : null);
  }

  /* ---------- Revoir mes erreurs ---------- */

  function startReview() {
    review = { items: missedQuestions().map(({ video, q }) => ({ vid: video.id, qid: q.id })), pos: 0, given: {}, fixed: 0 };
  }

  function markFixed(video, q) {
    const qs = quizState(video.id);
    qs.answers[q.id] = q.answer;
    if (qs.bestAnswers) {
      qs.bestAnswers[q.id] = q.answer;
      qs.best = correctCount(video, qs.bestAnswers);
    }
    save();
  }

  function reviewView() {
    if (!review) startReview();
    const back = h('a', { class: 'back', href: '#/quiz' }, 'Tous les quiz');
    if (!review.items.length) {
      review = null;
      return h('div', { class: 'player' }, back,
        h('h1', { class: 'player-title', tabindex: '-1' }, 'Revoir mes erreurs'),
        h('p', { class: 'lead' }, 'Aucune erreur à revoir pour le moment. Fais des quiz, puis reviens ici.'));
    }
    if (review.pos >= review.items.length) {
      const done = review;
      review = null;
      return h('div', { class: 'player' }, back,
        h('h1', { class: 'player-title', tabindex: '-1' }, 'Révision terminée'),
        h('p', { class: 'endscore' }, h('strong', {}, done.fixed), ' / ' + done.items.length + ' corrigées'),
        h('p', { class: 'lead' }, done.fixed === done.items.length ? 'Toutes tes erreurs sont corrigées.' : 'Les questions encore fausses restent dans ta liste.'),
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn primary', id: 'review-again', onclick: () => { startReview(); render({ focus: 'h1' }); } }, 'Recommencer la révision'),
          h('a', { class: 'btn', href: '#/' }, "Retour à l'accueil")));
    }
    const item = review.items[review.pos];
    const video = data.videos.find((v) => v.id === item.vid);
    const q = video && video.questions.find((x) => x.id === item.qid);
    if (!q) { review.pos += 1; return reviewView(); }
    const given = review.given[q.id];
    const answered = !!given;
    const options = LETTERS.map((letter) => {
      let cls = 'option';
      if (answered && letter === q.answer) cls += ' ok';
      else if (answered && letter === given) cls += ' bad';
      return h('label', { class: cls },
        h('input', { type: 'radio', name: 'answer', value: letter, checked: given === letter, disabled: answered }),
        h('span', { class: 'key', 'aria-hidden': 'true' }, letter),
        h('span', { class: 'option-text' }, fr(q.options[letter])));
    });
    const form = h('form', {
      class: 'question',
      onsubmit: (event) => {
        event.preventDefault();
        const choice = new FormData(form).get('answer');
        if (!choice) { toast('Choisis une réponse.'); return; }
        review.given[q.id] = choice;
        if (choice === q.answer) { review.fixed += 1; markFixed(video, q); }
        render({ keepScroll: true, focus: '#next' });
      }
    },
    h('fieldset', {}, h('legend', {}, fr(q.prompt)), options),
    !answered ? h('div', { class: 'row' }, h('button', { type: 'submit', class: 'btn primary' }, 'Valider ma réponse')) : null);
    const feedback = h('div', { 'aria-live': 'polite' }, answered ? h('div', { class: 'feedback ' + (given === q.answer ? 'ok' : 'bad') },
      h('h2', {}, given === q.answer ? 'Corrigé' : 'Encore raté'),
      h('p', {}, fr(q.explain)),
      h('button', { type: 'button', class: 'btn primary', id: 'next', onclick: () => { review.pos += 1; render({ focus: 'h1' }); } },
        review.pos + 1 < review.items.length ? 'Question suivante' : 'Voir le bilan')) : null);
    return h('div', { class: 'player' }, back,
      h('h1', { class: 'player-title', tabindex: '-1' }, 'Revoir mes erreurs'),
      h('p', { class: 'muted' }, 'Question ' + (review.pos + 1) + ' sur ' + review.items.length + ' · ' + video.id + ' : ' + fr(video.title)),
      videoSources(video.id),
      form, feedback);
  }

  /* ---------- Quiz ---------- */

  function quizListView() {
    const missed = missedQuestions();
    return h('div', {},
      h('header', { class: 'page-head' },
        h('h1', {}, 'Quiz par vidéo'),
        h('p', { class: 'lead' }, "Une question à la fois. L'explication s'affiche quand tu as validé ta réponse. En cas de nouvel essai, ton meilleur score est gardé.")),
      h('ul', { class: 'quiz-list' }, data.videos.map((video) => {
        const status = videoStatus(video);
        const answered = Object.keys(quizState(video.id).answers).length;
        return h('li', {},
          h('a', { href: '#/quiz/' + video.id },
            h('span', { class: 'quiz-id' }, video.id),
            h('span', { class: 'quiz-title' }, video.title),
            h('span', { class: 'quiz-meta' },
              statusTag(status),
              h('span', { class: 'quiz-score' },
                status === 'new' ? video.questions.length + ' questions'
                  : status === 'progress' ? answered + ' / ' + video.questions.length + ' répondues'
                    : videoScore(video) + ' / ' + video.questions.length))));
      })),
      missed.length ? h('section', {},
        h('h2', {}, 'Notions à retravailler'),
        h('a', { class: 'btn primary', href: '#/erreurs' }, 'Revoir mes erreurs (' + missed.length + ')'),
        h('ul', { class: 'topics' }, missed.map(({ video, q }) =>
          h('li', {}, h('a', { href: '#/quiz/' + video.id }, video.id), ' ' + data.topics[q.id])))) : null);
  }

  function quizPlayerView(vid) {
    const video = data.videos.find((item) => item.id === vid);
    if (!video) return notFoundView();
    const qs = quizState(vid);
    if (qs.done) return quizEndView(video, qs);

    const index = Math.min(qs.pos, video.questions.length - 1);
    const q = video.questions[index];
    const given = qs.answers[q.id];
    const answered = !!given;
    const isLast = index === video.questions.length - 1;

    const options = LETTERS.map((letter) => {
      let cls = 'option';
      if (answered && letter === q.answer) cls += ' ok';
      else if (answered && letter === given) cls += ' bad';
      const verdict = !answered ? null
        : letter === q.answer ? h('span', { class: 'verdict' }, 'Bonne réponse')
          : letter === given ? h('span', { class: 'verdict' }, 'Ta réponse') : null;
      return h('label', { class: cls },
        h('input', { type: 'radio', name: 'answer', value: letter, checked: given === letter, disabled: answered }),
        h('span', { class: 'key', 'aria-hidden': 'true' }, letter),
        h('span', { class: 'option-text' }, fr(q.options[letter])),
        verdict);
    });

    const form = h('form', {
      class: 'question',
      onsubmit: (event) => {
        event.preventDefault();
        const picked = form.querySelector('input[name="answer"]:checked');
        if (answered) return;
        if (!picked) { toast('Choisis une réponse avant de valider.'); return; }
        qs.answers[q.id] = picked.value;
        save();
        render({ keepScroll: true, focus: '#next' });
      }
    },
    h('fieldset', {},
      h('legend', {}, fr(q.prompt)),
      options),
    !answered ? h('div', { class: 'row' },
      h('button', { type: 'submit', class: 'btn primary' }, 'Valider ma réponse'),
      h('span', { class: 'hint-keys' }, 'Clavier : ', h('kbd', {}, 'A'), ' à ', h('kbd', {}, 'D'), ' puis ', h('kbd', {}, 'Entrée'))) : null);

    const feedback = h('div', { 'aria-live': 'polite' }, answered ? h('div', { class: 'feedback ' + (given === q.answer ? 'ok' : 'bad') },
      h('h2', {}, given === q.answer ? 'Bonne réponse' : 'Pas tout à fait'),
      h('p', {}, fr(q.explain)),
      h('button', {
        type: 'button', class: 'btn primary', id: 'next',
        onclick: () => {
          if (isLast) finishQuiz(video, qs);
          else qs.pos = index + 1;
          save();
          render({ focus: isLast ? 'h1' : null });
        }
      }, isLast ? 'Voir mon résultat' : 'Question suivante')) : null);

    return h('div', { class: 'player' },
      h('a', { class: 'back', href: '#/quiz' }, 'Tous les quiz'),
      h('h1', { class: 'player-title' }, video.id + ' : ' + fr(video.title)),
      videoSources(video.id),
      h('div', { class: 'player-progress' },
        h('ol', { class: 'dots', 'aria-hidden': 'true' }, video.questions.map((item, i) => {
          const a = qs.answers[item.id];
          return h('li', { class: (a ? (a === item.answer ? 'ok' : 'bad') : '') + (i === index ? ' current' : '') });
        })),
        h('span', {}, 'Question ' + (index + 1) + ' sur ' + video.questions.length)),
      form,
      feedback);
  }

  function finishQuiz(video, qs) {
    const score = correctCount(video, qs.answers);
    qs.done = true;
    if (qs.best === null || score >= qs.best) {
      qs.best = score;
      qs.bestAnswers = Object.assign({}, qs.answers);
    }
  }

  function quizEndView(video, qs) {
    const total = video.questions.length;
    const score = correctCount(video, qs.answers);
    const missed = video.questions.filter((q) => qs.answers[q.id] !== q.answer);
    const next = data.videos[data.videos.indexOf(video) + 1];
    const message = !missed.length ? 'Sans faute. Tu peux passer à la suite.'
      : score / total >= 0.6 ? "L'essentiel est là. Relis les points ci-dessous avant de continuer."
        : 'Revois la vidéo ' + video.id + ', puis retente le quiz.';

    return h('div', { class: 'player' },
      h('a', { class: 'back', href: '#/quiz' }, 'Tous les quiz'),
      h('h1', { class: 'player-title', tabindex: '-1' }, video.id + ' : ' + fr(video.title)),
      videoSources(video.id),
      h('p', { class: 'endscore' }, h('strong', {}, score), ' / ' + total),
      h('p', { class: 'lead' }, message),
      qs.best > score ? h('p', { class: 'muted' }, 'Ton meilleur score reste ' + qs.best + ' / ' + total + '.') : null,
      missed.length ? h('section', {},
        h('h2', {}, 'Notions à revoir'),
        h('ul', { class: 'review' }, missed.map((q) => h('li', {},
          h('h3', {}, data.topics[q.id]),
          h('p', { class: 'muted' }, fr(q.prompt)),
          h('dl', {},
            h('dt', {}, 'Ta réponse'), h('dd', {}, fr(q.options[qs.answers[q.id]] || 'Aucune')),
            h('dt', {}, 'Bonne réponse'), h('dd', {}, fr(q.options[q.answer]))),
          h('p', {}, fr(q.explain)))))) : null,
      h('div', { class: 'row' },
        next ? h('a', { class: 'btn primary', href: '#/quiz/' + next.id }, 'Quiz suivant : ' + next.id)
          : h('a', { class: 'btn primary', href: '#/missions' }, 'Passer aux missions'),
        h('button', {
          type: 'button', class: 'btn', id: 'retry',
          onclick: () => {
            qs.pos = 0; qs.answers = {}; qs.done = false;
            save(); render();
          }
        }, 'Refaire ce quiz')));
  }

  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]')) return;
    const parts = route();
    if (parts[0] !== 'quiz' || !parts[1]) return;
    const letter = event.key.toLowerCase();
    const form = main.querySelector('form.question');
    if (!form) return;
    if (LETTERS.includes(letter)) {
      const input = form.querySelector('input[value="' + letter + '"]');
      if (input && !input.disabled) { input.checked = true; input.focus(); event.preventDefault(); }
    }
  });

  /* ---------- Missions : liste ---------- */

  function missionListView() {
    return h('div', {},
      h('header', { class: 'page-head' },
        h('h1', {}, 'Missions'),
        h('p', { class: 'lead' }, 'Fais-les dans l\'ordre : la mission 1 donne le lab, la 2 la règle, la 3 les alertes. Chacune vaut 10 points et se termine par un export prêt pour ta PR.')),
      h('div', { class: 'mission-list' }, data.missions.map((mission) => {
        const progress = missionProgress(mission);
        return h('article', { class: 'panel' },
          h('div', { class: 'panel-head' },
            h('h2', {}, 'Mission ' + mission.num + ' : ' + mission.title),
            statusTag(missionStatus(progress))),
          h('p', {}, mission.goal),
          h('dl', { class: 'facts' },
            h('dt', {}, 'Durée'), h('dd', {}, mission.duration),
            h('dt', {}, 'Barème'), h('dd', {}, mission.scoring.map((row) => row[0] + ' (' + row[1] + ')').join(', '))),
          videoPrereqs(mission),
          missionSources(mission.id),
          h('div', { class: 'mission-foot' },
            meter(progress.ok, progress.total, 'Progression de la mission ' + mission.num),
            h('span', {}, progress.ok + ' / ' + progress.total),
            h('a', { class: 'btn primary', href: '#/mission/' + mission.id },
              progress.done ? 'Revoir' : progress.started ? 'Reprendre' : 'Commencer')));
      })));
  }

  /* ---------- Missions : étape ---------- */

  function missionView(mid, stepId) {
    const mission = data.missions.find((item) => item.id === mid);
    if (!mission) return notFoundView();
    const ms = missionState(mid);
    const wanted = mission.steps.find((step) => step.id === (stepId || resumeStep(mission)));
    if (!wanted) return notFoundView();
    const index = mission.steps.indexOf(wanted);
    const locked = stepLocked(wanted, ms);
    if (!locked && !ms.checks['seen.' + wanted.id]) { ms.checks['seen.' + wanted.id] = true; save(); }

    const stepper = h('ol', { class: 'stepper' });
    const todo = h('div', { class: 'todo', 'aria-live': 'polite' });
    const ctx = { mission, ms, refresh };

    function refresh() {
      stepper.replaceChildren(...mission.steps.map((step) => {
        const isLocked = stepLocked(step, ms);
        const done = !isLocked && stepDone(step, ms);
        const label = [
          h('span', { class: 'mark', 'aria-hidden': 'true' }, done ? '✓' : ''),
          h('span', {}, step.short),
          h('span', { class: 'sr' }, isLocked ? ' (verrouillé)' : done ? ' (terminé)' : '')
        ];
        return h('li', { class: (done ? 'done' : '') + (isLocked ? ' locked' : '') },
          isLocked ? h('span', { class: 'step-link' }, label)
            : h('a', { class: 'step-link', href: '#/mission/' + mid + '/' + step.id, 'aria-current': step === wanted ? 'step' : null }, label));
      }));
      const missing = locked ? [] : stepRequirements(wanted, ms).filter((req) => !req.ok);
      todo.replaceChildren(...(locked ? [] : missing.length
        ? [h('p', {}, 'Il reste à faire dans cette étape :'), h('ul', {}, missing.map((req) => h('li', {}, rich(req.label))))]
        : [h('p', { class: 'done' }, 'Étape complète.')]));
      const exportBox = main.querySelector('[data-export]') || content.querySelector('[data-export]');
      if (exportBox) exportBox.refreshExport();
      renderChrome();
    }

    const content = h('div', { class: 'step-body' });
    if (locked) {
      content.append(h('div', { class: 'callout warn' },
        h('h3', {}, 'Étape verrouillée'),
        h('p', {}, "Valide d'abord les fiches précédentes. En triage, on traite une alerte à la fois."),
        h('a', { class: 'btn primary', href: '#/mission/' + mid + '/' + resumeStep(mission) }, "Aller à l'étape en cours")));
    } else {
      append(content, wanted.blocks.map((block) => renderBlock(block, ctx)));
    }

    const prev = mission.steps[index - 1];
    const next = mission.steps[index + 1];
    const nextLocked = next && stepLocked(next, ms);
    const view = h('div', { class: 'mission' },
      h('div', { class: 'mission-top' },
        h('a', { class: 'back', href: '#/missions' }, 'Toutes les missions'),
        h('button', {
          type: 'button', class: 'linklike',
          onclick: () => confirmDialog(
            'Recommencer la mission ' + mission.num + ' ?',
            'Tes réponses, fiches et cases cochées de cette mission seront effacées. Les quiz et les autres missions ne changent pas.',
            'Recommencer',
            () => {
              delete state.missions[mid];
              save();
              const target = '#/mission/' + mid + '/' + mission.steps[0].id;
              if (location.hash === target) render(); else location.hash = target;
            })
        }, 'Recommencer cette mission')),
      h('p', { class: 'mission-name' }, 'Mission ' + mission.num + ' : ' + mission.title),
      h('nav', { 'aria-label': 'Étapes de la mission' }, stepper),
      h('h1', {}, locked ? wanted.short + ' : verrouillée' : fr(wanted.title)),
      locked ? null : h('p', { class: 'muted' }, fr('Durée : ' + wanted.minutes)),
      content,
      todo,
      h('div', { class: 'step-nav' },
        prev ? h('a', { class: 'btn', href: '#/mission/' + mid + '/' + prev.id }, 'Précédent : ' + prev.short) : h('span', {}),
        locked ? null : next
          ? (nextLocked
            ? h('span', { class: 'muted' }, 'La suite s\'ouvre quand ta fiche est validée.')
            : h('a', { class: 'btn primary', href: '#/mission/' + mid + '/' + next.id }, 'Suivant : ' + next.short))
          : h('a', { class: 'btn primary', href: '#/missions' }, 'Retour aux missions')));
    refresh();
    return view;
  }

  function rerender(focus) {
    render({ keepScroll: true, focus });
  }

  function renderBlock(block, ctx) {
    const { ms } = ctx;
    if (block.after && !ms.submitted[block.after]) return null;
    switch (block.type) {
      case 'p': return h('p', {}, rich(block.text));
      case 'list': return h(block.ordered ? 'ol' : 'ul', { class: 'prose-list' }, block.items.map((item) => h('li', {}, rich(item))));
      case 'table': return h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, block.head.map((cell) => h('th', { scope: 'col' }, cell)))),
        h('tbody', {}, block.rows.map((row) => h('tr', {}, row.map((cell) => h('td', {}, rich(cell))))))));
      case 'callout': return h('div', { class: 'callout ' + block.tone }, h('h3', {}, rich(block.title)), h('p', {}, rich(block.text)));
      case 'code': return codeBlock(block.label, () => block.code.replace(/\{\{prenom\}\}/g, branchName()));
      case 'sample': return h('pre', { class: 'sample' }, block.text);
      case 'details': return h('details', {}, h('summary', {}, block.title), block.blocks.map((child) => renderBlock(child, ctx)));
      case 'checks': return checksBlock(block, ctx);
      case 'field': return fieldBlock(block, ctx);
      case 'prenom': return prenomBlock();
      case 'choice': return choiceBlock(block, ctx);
      case 'checkpoint': return checkpointBlock(block, ctx);
      case 'http': return httpBlock(block, ctx);
      case 'evidence': return evidenceBlock(block, ctx);
      case 'rule': return ruleBlock();
      case 'canvas': return canvasBlock(block, ctx);
      case 'fplist': return fpBlock(block, ctx);
      case 'sigma': return sigmaBlock(block, ctx);
      case 'fiche': return ficheBlock(block, ctx);
      case 'mentor': return mentorBlock(block, ctx);
      case 'export': return exportBlock(block, ctx);
      default: throw new Error('Type de bloc inconnu : ' + block.type);
    }
  }

  function branchName() {
    const slug = state.prenom.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return slug || 'prenom';
  }

  /* ---------- Blocs simples ---------- */

  function codeBlock(label, getCode) {
    const code = h('code', {}, getCode());
    const box = h('figure', { class: 'code' },
      h('figcaption', {}, h('span', {}, label),
        h('button', { type: 'button', class: 'copy', 'aria-label': 'Copier : ' + label, onclick: () => copyText(getCode()) }, 'Copier')),
      h('pre', { tabindex: '0' }, code));
    box.dataset.code = '';
    box.refreshCode = () => { code.textContent = getCode(); };
    return box;
  }

  function prenomBlock() {
    return h('div', { class: 'field' },
      h('label', { for: 'prenom' }, 'Ton prénom'),
      h('p', { class: 'help' }, 'Il sert seulement à nommer ta branche dans les commandes.'),
      h('input', {
        type: 'text', id: 'prenom', value: state.prenom, autocomplete: 'given-name', maxlength: 40,
        oninput: (event) => {
          state.prenom = event.target.value;
          save();
          main.querySelectorAll('[data-code]').forEach((el) => el.refreshCode());
        }
      }));
  }

  function checksBlock(block, ctx) {
    const { ms, refresh } = ctx;
    return h('fieldset', { class: 'checks' },
      h('legend', {}, block.title),
      block.items.map((item) => {
        const key = block.id + '.' + item.id;
        return h('label', {},
          h('input', {
            type: 'checkbox', checked: !!ms.checks[key],
            onchange: (event) => { ms.checks[key] = event.target.checked; save(); refresh(); }
          }),
          h('span', {}, rich(item.label)));
      }));
  }

  function makeInput(ctx, key, options) {
    const { ms, refresh } = ctx;
    const props = {
      id: options.id, value: ms.values[key] || '', readonly: options.readonly, placeholder: options.placeholder,
      class: options.mono ? 'mono' : null, spellcheck: options.mono ? 'false' : null,
      'aria-describedby': options.describedby,
      oninput: (event) => {
        ms.values[key] = event.target.value;
        save();
        if (options.onchange) options.onchange(event.target.value);
        refresh();
      }
    };
    if (options.input === 'text') return h('input', Object.assign({ type: 'text' }, props));
    return h('textarea', Object.assign({ rows: options.rows || 3 }, props));
  }

  function fieldBlock(block, ctx) {
    const id = 'field-' + block.id;
    const status = h('p', { class: 'field-status', 'aria-live': 'polite' });
    const update = (value) => {
      let message = '';
      if (block.maxLines && lineCount(value) > block.maxLines) message = lineCount(value) + ' lignes : ' + block.maxLines + ' maximum.';
      else if (block.pattern && value.trim() && !new RegExp(block.pattern, 'i').test(value.trim())) message = block.patternHelp;
      status.textContent = message;
    };
    update(ctx.ms.values[block.id] || '');
    return h('div', { class: 'field' },
      h('label', { for: id }, block.label, block.optional ? h('span', { class: 'opt' }, ' (facultatif)') : null),
      block.help ? h('p', { class: 'help', id: id + '-help' }, rich(block.help)) : null,
      makeInput(ctx, block.id, {
        id, rows: block.rows, mono: block.mono, input: block.input,
        describedby: block.help ? id + '-help' : null, onchange: update
      }),
      status);
  }

  function choiceBlock(block, ctx) {
    const { ms, refresh } = ctx;
    return h('fieldset', { class: 'choices' },
      h('legend', {}, block.label),
      block.options.map((option) => h('label', { class: 'option' },
        h('input', {
          type: 'radio', name: block.id, value: option.value, checked: ms.values[block.id] === option.value,
          onchange: () => { ms.values[block.id] = option.value; save(); refresh(); }
        }),
        h('span', { class: 'key', 'aria-hidden': 'true' }, option.value),
        h('span', { class: 'option-text' }, h('strong', {}, option.label), h('span', { class: 'help' }, rich(option.hint))))));
  }

  /* ---------- Indices et checkpoints ---------- */

  function hintsBox(hints, title) {
    if (!hints || !hints.length) return null;
    let shown = 0;
    const list = h('ol', {});
    const button = h('button', {
      type: 'button', class: 'linklike',
      onclick: () => {
        list.append(h('li', {}, rich(hints[shown])));
        shown += 1;
        if (shown === hints.length) button.remove();
        else button.textContent = 'Encore un indice (' + shown + '/' + hints.length + ')';
      }
    }, title || 'Un indice');
    return h('div', { class: 'hints', 'aria-live': 'polite' }, list, button);
  }

  function checkpointBlock(block, ctx) {
    const { ms, refresh } = ctx;
    const submitted = !!ms.submitted[block.id];
    const id = 'cp-' + block.id;
    const noteKey = block.id + '.note';

    const submit = () => {
      if (text(ms, block.id).length < CHECKPOINT_MIN) {
        toast('Écris d\'abord ta réponse, même courte. Le retour vient après.');
        document.getElementById(id).focus();
        return;
      }
      ms.submitted[block.id] = true;
      save();
      rerender('#' + id + '-feedback');
    };

    return h('section', { class: 'checkpoint' + (submitted ? ' submitted' : '') },
      h('h2', {}, block.title),
      h('label', { for: id }, rich(block.question)),
      block.help ? h('p', { class: 'help' }, rich(block.help)) : null,
      makeInput(ctx, block.id, { id, rows: block.rows || 3, readonly: submitted }),
      submitted ? h('div', { class: 'expected', id: id + '-feedback', tabindex: '-1' },
        h('h3', {}, "L'idée attendue"),
        h('p', {}, rich(block.expected)),
        h('fieldset', { class: 'self' },
          h('legend', {}, 'Et ta réponse ?'),
          [['ok', "J'avais l'idée"], ['partial', 'En partie'], ['review', 'À revoir']].map(([value, label]) =>
            h('label', {}, h('input', {
              type: 'radio', name: id + '-self', value, checked: ms.self[block.id] === value,
              onchange: () => { ms.self[block.id] = value; save(); }
            }), h('span', {}, label)))),
        h('label', { for: id + '-note' }, 'Ce que tu ajoutes après lecture ', h('span', { class: 'opt' }, '(facultatif)')),
        makeInput(ctx, noteKey, { id: id + '-note', rows: 2 }))
        : h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn', onclick: submit }, 'Valider et voir le retour'),
          hintsBox(block.hints)));
  }

  /* ---------- Mission 1 ---------- */

  function httpBlock(block, ctx) {
    const box = h('div', { 'aria-live': 'polite' });
    const update = (raw) => {
      const value = raw.trim();
      let tone = '';
      let message = '';
      if (value === '401' || value === '403') { tone = 'ok'; message = 'Le manager écoute et demande une authentification. C\'est ta preuve : garde cette ligne pour la PR.'; }
      else if (value === '000') { tone = 'warn'; message = 'Le manager n\'écoute pas. Attends 3 minutes si tu viens de démarrer, puis reprends le diagnostic de l\'étape B.'; }
      else if (/^\d{3}$/.test(value)) { tone = 'warn'; message = 'Code inattendu sur ce port. Vérifie que tu interroges bien https://localhost:55000/ et qu\'aucun autre service n\'utilise le port.'; }
      box.replaceChildren(...(message ? [h('p', { class: 'inline-result ' + tone }, fr(message))] : []));
    };
    update(ctx.ms.values[block.id] || '');
    return h('div', { class: 'field' },
      h('label', { for: 'http' }, 'Code HTTP obtenu'),
      h('p', { class: 'help' }, 'Les 3 chiffres affichés par curl.'),
      makeInput(ctx, block.id, { id: 'http', input: 'text', mono: true, onchange: update }),
      box);
  }

  function parseIPv4(value) {
    const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(value);
    if (!match) return null;
    const octets = match.slice(1).map(Number);
    return octets.every((n) => n <= 255) ? octets : null;
  }

  function isInternalIPv4([a, b, c]) {
    return a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 169 && b === 254) || (a === 100 && b >= 64 && b <= 127) ||
      // Plages réservées à la documentation.
      (a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113);
  }

  function looksLikeIPv6(value) {
    return value.includes(':') && /^[0-9a-f:.]+$/i.test(value);
  }

  function isInternalIPv6(value) {
    return /^(::1$|f[cd]|fe[89ab]|2001:db8:|::ffff:(10|127|192\.168)\.)/i.test(value);
  }

  function stringValues(value) {
    if (typeof value === 'string') return [value];
    if (value && typeof value === 'object') return Object.values(value).flatMap(stringValues);
    return [];
  }

  function validateEvidence(raw) {
    const errors = [];
    const warnings = [];
    const infos = [];
    let doc;
    try {
      doc = JSON.parse(raw);
    } catch (err) {
      return { errors: ['JSON invalide : vérifie les guillemets et les virgules. Détail : ' + err.message], warnings, infos, doc: null };
    }
    if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
      return { errors: ['Le fichier doit contenir un seul événement, entre accolades.'], warnings, infos, doc: null };
    }

    const filled = (key) => doc[key] !== undefined && doc[key] !== null && !['', '-'].includes(String(doc[key]).trim());
    ['EventID', 'Timestamp', 'IpAddress', 'TargetUserName'].forEach((key) => {
      if (!filled(key)) errors.push('Champ obligatoire absent ou vide : ' + key + '.');
    });

    if (filled('EventID') && Number(doc.EventID) !== 4625) errors.push('EventID doit valoir 4625 pour un échec d\'ouverture de session.');

    if (filled('Timestamp')) {
      const stamp = String(doc.Timestamp);
      const time = /^\d{4}-\d{2}-\d{2}T(\d{2}):\d{2}/.exec(stamp);
      if (!time || Number.isNaN(Date.parse(stamp))) errors.push('Timestamp illisible. Format attendu : 2026-12-06T03:14:22.000Z.');
      else {
        const hour = Number(time[1]);
        if (hour < 6 || hour >= 22) infos.push('Créneau inhabituel (nuit) : garde-le en tête pour la mission 3.');
        if (!/(Z|[+-]\d{2}:?\d{2})$/.test(stamp)) warnings.push('Timestamp sans fuseau horaire. Ajoute Z (UTC) ou un décalage comme +01:00.');
      }
    }

    if (filled('IpAddress')) {
      const ip = String(doc.IpAddress).trim();
      if (!parseIPv4(ip) && !looksLikeIPv6(ip)) errors.push('IpAddress n\'est pas une adresse IP valide.');
    }

    const values = stringValues(doc);
    const publicIps = new Set();
    values.forEach((value) => {
      (value.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || []).forEach((candidate) => {
        const octets = parseIPv4(candidate);
        if (octets && !isInternalIPv4(octets)) publicIps.add(candidate);
      });
      const trimmed = value.trim();
      if (looksLikeIPv6(trimmed) && (trimmed.match(/:/g) || []).length > 2 && !isInternalIPv6(trimmed)) publicIps.add(trimmed);
    });
    publicIps.forEach((ip) => warnings.push('IP publique détectée : ' + ip + '. Remplace-la par une adresse privée (10.x, 172.16.x, 192.168.x).'));

    values.filter((value) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value))
      .forEach((value) => warnings.push('Adresse e-mail détectée : ' + value + '. Remplace-la par une valeur fictive.'));

    if (filled('TargetUserName')) {
      const user = String(doc.TargetUserName).trim();
      const generic = /(svc|adm|test|lab|user|backup|service|demo|student|etudiant|sql|web|guest|invite)/i.test(user);
      if (!generic && /^\p{L}{2,}[ ._-]\p{L}{2,}$/u.test(user)) {
        warnings.push('« ' + user + ' » ressemble à un vrai nom (prénom.nom). Utilise un compte fictif comme svc_backup.');
      }
    }

    try {
      const model = JSON.parse(data.sample);
      if (['Timestamp', 'IpAddress', 'TargetUserName'].every((key) => model[key] === doc[key])) {
        warnings.push('IP, compte et heure sont encore ceux du modèle. Change au moins une valeur pour en faire ton evidence.');
      }
    } catch (err) {
      console.warn('Modèle d\'evidence illisible.', err);
    }
    return { errors, warnings, infos, doc };
  }

  function evidenceBlock(block, ctx) {
    const { ms, refresh } = ctx;
    if (ms.values[block.id] === undefined) ms.values[block.id] = data.sample;
    const result = h('div', { class: 'evidence-result', 'aria-live': 'polite' });

    const show = () => {
      const check = validateEvidence(ms.values[block.id]);
      const list = (items, tone) => items.map((item) => h('li', { class: tone }, fr(item)));
      const heading = check.errors.length ? 'À corriger avant de continuer'
        : check.warnings.length ? 'Champs obligatoires présents, mais relis ces points' : 'Evidence valide';
      result.replaceChildren(h('div', { class: 'callout ' + (check.errors.length ? 'bad' : check.warnings.length ? 'warn' : 'ok') },
        h('h3', {}, heading),
        h('ul', {}, list(check.errors, 'bad'), list(check.warnings, 'warn'), list(check.infos, 'ok'),
          !check.errors.length && !check.warnings.length ? h('li', { class: 'ok' }, 'Aucune IP publique ni nom évident détecté. Cette vérification est simple : relis quand même toi-même.') : null)));
      return check;
    };

    const area = h('textarea', {
      id: 'evidence', rows: 20, class: 'mono', spellcheck: 'false', value: ms.values[block.id],
      oninput: (event) => {
        ms.values[block.id] = event.target.value;
        ms.submitted[block.id] = false;
        result.replaceChildren();
        save();
        refresh();
      }
    });
    if (ms.submitted[block.id]) show();

    return h('div', { class: 'field' },
      h('label', { for: 'evidence' }, 'Ton événement 4625'),
      h('p', { class: 'help' }, rich('Champs obligatoires : `EventID`, `Timestamp`, `IpAddress`, `TargetUserName`.')),
      area,
      h('div', { class: 'row' },
        h('button', {
          type: 'button', class: 'btn primary', id: 'check-evidence',
          onclick: () => { ms.submitted[block.id] = !show().errors.length; save(); refresh(); }
        }, 'Vérifier mon JSON'),
        h('button', { type: 'button', class: 'btn', onclick: () => copyText(area.value) }, 'Copier'),
        h('button', { type: 'button', class: 'btn', onclick: () => download('evidence_4625.json', area.value, 'application/json') }, 'Télécharger'),
        h('button', {
          type: 'button', class: 'linklike',
          onclick: () => confirmDialog('Revenir au modèle ?', 'Tes modifications du JSON seront perdues.', 'Revenir au modèle', () => {
            ms.values[block.id] = data.sample;
            ms.submitted[block.id] = false;
            save();
            rerender('#evidence');
          })
        }, 'Revenir au modèle')),
      result);
  }

  /* ---------- Mission 2 ---------- */

  function ruleBlock() {
    const lines = data.rule.replace(/\n$/, '').split('\n');
    return h('figure', { class: 'code rule' },
      h('figcaption', {}, h('span', {}, 'rules/win_bruteforce_4625.yml (lecture seule)'),
        h('button', { type: 'button', class: 'copy', onclick: () => copyText(data.rule) }, 'Copier')),
      h('pre', { tabindex: '0' }, h('code', {}, lines.map((line) => {
        const pair = /^(\s*(?:- )?)([\w-]+)(:)(.*)$/.exec(line);
        const row = h('span', { class: 'line' + (line.startsWith('#') ? ' comment' : '') });
        if (pair && !line.startsWith('#')) append(row, [pair[1], h('b', {}, pair[2]), pair[3] + pair[4]]);
        else append(row, [line]);
        append(row, ['\n']);
        return row;
      }))));
  }

  function canvasText(ms, block) {
    return block.fields.map((field) => field.key + ' ' + (text(ms, block.id + '.' + field.id) || '[' + field.placeholder + ']')).join('\n');
  }

  function canvasBlock(block, ctx) {
    return h('div', { class: 'canvas' }, block.fields.map((field) => {
      const id = 'canvas-' + field.id;
      return h('div', { class: 'canvas-row' },
        h('label', { for: id }, field.key),
        makeInput(ctx, block.id + '.' + field.id, { id, rows: 2, placeholder: field.placeholder }));
    }));
  }

  function fpBlock(block, ctx) {
    const { ms } = ctx;
    const used = Object.keys(ms.values).filter((key) => key.startsWith(block.id + '.')).length;
    const rows = h('div', { class: 'fp-rows' });
    let count = 0;
    const addRow = () => {
      const index = count;
      count += 1;
      rows.append(makeInput(ctx, fpKey(block, index), { id: 'fp-' + index, input: 'text', placeholder: 'Faux positif ' + (index + 1) }));
      rows.lastChild.setAttribute('aria-label', 'Faux positif ' + (index + 1));
    };
    for (let i = 0; i < Math.max(block.min, used); i += 1) addRow();
    return h('div', { class: 'field' },
      h('p', { class: 'label' }, block.label),
      h('p', { class: 'help' }, rich(block.help)),
      rows,
      h('button', {
        type: 'button', class: 'linklike',
        onclick: () => {
          if (count >= 8) { toast('8 faux positifs suffisent largement.'); return; }
          addRow();
          rows.lastChild.focus();
        }
      }, 'Ajouter un faux positif'));
  }

  function sigmaBlock(block, ctx) {
    const box = h('div', { 'aria-live': 'polite' });
    const update = (value) => {
      const filled = value.trim();
      box.replaceChildren(...(!filled ? [] : [sigmaIsClean(filled)
        ? h('p', { class: 'inline-result ok' }, fr('Sortie conforme : aucune erreur, aucun problème de validation.'))
        : h('p', { class: 'inline-result warn' }, fr('Je ne retrouve pas « Found 0 errors » et « No validation issues found ». Corrige la règle, puis relance la commande.'))]));
    };
    update(ctx.ms.values[block.id] || '');
    return h('div', { class: 'field' },
      h('label', { for: 'sigma' }, block.label),
      h('p', { class: 'help' }, rich(block.help)),
      makeInput(ctx, block.id, { id: 'sigma', rows: 4, mono: true, onchange: update }),
      box);
  }

  /* ---------- Mission 3 ---------- */

  function ficheMissing(block, ms) {
    return FICHE_FIELDS.filter((field) => {
      const value = text(ms, ficheKey(block, field.id));
      if (field.id === 'decision') return !DECISIONS.includes(value);
      return value.length < field.min;
    });
  }

  function ficheBlock(block, ctx) {
    const { ms, refresh } = ctx;
    const submitted = !!ms.submitted[block.id];
    const error = h('p', { class: 'field-status', 'aria-live': 'polite' });

    const fields = FICHE_FIELDS.map((field) => {
      const key = ficheKey(block, field.id);
      const id = block.id + '-' + field.id;
      if (field.id === 'decision') {
        return h('fieldset', { class: 'decision' },
          h('legend', {}, field.label),
          DECISIONS.map((value) => h('label', {},
            h('input', {
              type: 'radio', name: id, value, checked: ms.values[key] === value, disabled: submitted,
              onchange: () => { ms.values[key] = value; save(); refresh(); }
            }), h('span', {}, value))));
      }
      return h('div', { class: 'field' },
        h('label', { for: id }, field.label),
        h('p', { class: 'help', id: id + '-help' }, field.help),
        makeInput(ctx, key, { id, rows: field.rows, readonly: submitted, describedby: id + '-help' }));
    });

    return [
      h('section', { class: 'alert' },
        h('h2', {}, "Ce que dit l'alerte"),
        h('dl', {}, block.facts.map(([key, value]) => [h('dt', {}, key), h('dd', {}, rich(value))]))),
      submitted ? null : hintsBox(block.hints, 'Je bloque : pose-moi une question'),
      h('section', { class: 'fiche' },
        h('h2', {}, submitted ? 'Ta fiche, validée' : 'Ta fiche de triage'),
        fields,
        submitted ? null : [error, h('button', {
          type: 'button', class: 'btn primary', id: 'submit-' + block.id,
          onclick: () => {
            const missing = ficheMissing(block, ms);
            if (missing.length) {
              error.textContent = 'À compléter : ' + missing.map((field) => field.label).join(', ') + '.';
              const target = main.querySelector('#' + block.id + '-' + missing[0].id) || main.querySelector('.decision input');
              target.focus();
              return;
            }
            confirmDialog('Valider cette fiche ?', 'Tu ne pourras plus la modifier. Le checkpoint et la suite s\'ouvriront.', 'Valider la fiche', () => {
              ms.submitted[block.id] = true;
              save();
              rerender('.checkpoint textarea');
              const checkpoint = main.querySelector('.checkpoint');
              if (checkpoint) checkpoint.scrollIntoView({ block: 'center' });
            });
          }
        }, 'Valider la fiche')])
    ];
  }

  function mentorBlock(block, ctx) {
    const { ms } = ctx;
    return h('div', { class: 'mentor' }, block.notes.map((note) => {
      const mine = text(ms, note.fiche + '.decision');
      const match = note.accepted.includes(mine);
      return h('article', {},
        h('h2', {}, note.alert),
        h('dl', {},
          h('dt', {}, 'Ta décision'), h('dd', {}, h('code', {}, mine), ' ',
            h('span', { class: 'tag ' + (match ? 'ok' : 'warn') }, match ? 'Dans la référence' : 'À discuter')),
          h('dt', {}, 'Référence'), h('dd', {}, fr(note.reference)),
          h('dt', {}, 'Pourquoi'), h('dd', {}, rich(note.why)),
          h('dt', {}, 'Ton raisonnement'), h('dd', { class: 'pre' }, text(ms, note.fiche + '.pourquoi'))));
    }));
  }

  /* ---------- Exports ---------- */

  const orTodo = (value) => value || '_À compléter_';

  function fence(value, lang) {
    const runs = (value.match(/`+/g) || []).map((run) => run.length);
    const ticks = '`'.repeat(Math.max(3, ...runs.map((n) => n + 1)));
    return ticks + (lang || '') + '\n' + value + '\n' + ticks;
  }

  function findBlock(mission, id) {
    return mission.steps.flatMap((step) => step.blocks).find((block) => block.id === id && block.type !== 'checks');
  }

  function answerMd(mission, ms, id) {
    const block = findBlock(mission, id);
    const note = text(ms, id + '.note');
    return '**' + block.title + '.** ' + block.question.replace(/\*\*/g, '') + '\n\n' +
      orTodo(text(ms, id)) + (note ? '\n\n_Ajout après lecture du retour :_ ' + note : '');
  }

  function prHeader(mission, ms) {
    const reviewer = text(ms, 'reviewer');
    return [
      '## Livrable', 'Exercice ' + mission.num + ' : ' + mission.title,
      '## Relu par un membre du groupe', orTodo(reviewer),
      '## Ce que le mentor doit regarder', orTodo(text(ms, 'mentor')),
      '## Definition of Done',
      '- [' + (reviewer ? 'x' : ' ') + '] Relu par un autre membre\n' +
      '- [ ] Correction du mentor appliquée, ou pas encore demandée\n' +
      '- [ ] Fichiers au bon endroit (`videos/`, `poly/`, `rules/`, `exercises/`, `exam/`, `docker/`)'
    ];
  }

  function exportMission1(mission, ms) {
    const evidence = text(ms, 'evidence');
    const loop = text(ms, 'loop');
    const logtest = text(ms, 'logtest');
    const code = text(ms, 'http');
    return prHeader(mission, ms).concat([
      '## Échauffement', orTodo(text(ms, 'warmup')),
      '## Preuve du lab',
      '`docker compose ps` :', text(ms, 'ps') ? fence(text(ms, 'ps'), 'text') : orTodo(''),
      'API du manager (`https://localhost:55000/`) : ' + (code ? '**HTTP ' + code + '**' : orTodo('')),
      loop ? '### Service qui boucle\n\n' + loop : null,
      'Preuve : ' + orTodo(text(ms, 'proof')),
      '## Evidence 4625', 'Dossier : `exercises/01-lab-docker-github/evidence/`',
      evidence && ms.submitted.evidence ? fence(evidence, 'json') : '_Evidence pas encore validée_',
      logtest ? '### Bonus logtest\n\n' + logtest : null,
      '## Checkpoints',
      answerMd(mission, ms, 'cpA'), answerMd(mission, ms, 'cpB'), answerMd(mission, ms, 'cpC'), answerMd(mission, ms, 'cpD'),
      '## Ce qui a marché, ce qui a bloqué', orTodo(text(ms, 'worked'))
    ]).filter(Boolean).join('\n\n') + '\n';
  }

  function exportMission2(mission, ms) {
    const option = findBlock(mission, 'option').options.find((item) => item.value === text(ms, 'option'));
    const fps = fpValues(ms, 'fps');
    const plan = [['t1', 'Préparer'], ['t2', 'Rejouer'], ['t3', 'Attendu'], ['t4', 'Contrôle négatif'], ['t5', 'Si ça échoue, on regarde']];
    return prHeader(mission, ms).concat([
      '## 1. Hypothèse', fence(canvasText(ms, findBlock(mission, 'canvas')), 'text'),
      '## 2. ATT&CK', '- Tactic : ' + orTodo(text(ms, 'tactic')) + '\n- Technique : ' + orTodo(text(ms, 'technique')),
      '## 3. Ce que j\'ai changé', option ? 'Option ' + option.value + ' : ' + option.label : orTodo(''),
      orTodo(text(ms, 'change')),
      text(ms, 'diff') ? fence(text(ms, 'diff'), /^(diff |--- |\+\+\+ |@@)/m.test(text(ms, 'diff')) ? 'diff' : 'yaml') : orTodo(''),
      '**Moins de bruit, sans angle mort :** ' + orTodo(text(ms, 'noise')),
      '`sigma check rules/*.yml` :', text(ms, 'sigma') ? fence(text(ms, 'sigma'), 'text') : orTodo(''),
      '## 4. Faux positifs', fps.length ? fps.map((fp) => '- ' + fp).join('\n') : orTodo(''),
      '## 5. Test plan', plan.map(([id, label], i) => (i + 1) + '. **' + label + ' :** ' + orTodo(text(ms, id)).replace(/\n/g, '\n   ')).join('\n'),
      '## 6. Checkpoints',
      answerMd(mission, ms, 'cpA'), answerMd(mission, ms, 'cpB'), answerMd(mission, ms, 'cpC'), answerMd(mission, ms, 'cpD'),
      '## Atelier : lecture de la règle de départ',
      answerMd(mission, ms, 'q1'), answerMd(mission, ms, 'q2'), answerMd(mission, ms, 'q3'), answerMd(mission, ms, 'q4')
    ]).join('\n\n') + '\n';
  }

  function exportMission3(mission, ms) {
    const parts = ['# Triage Tier 1'];
    ['f1', 'f2', 'f3'].forEach((id, i) => {
      const step = mission.steps.find((item) => item.blocks.some((block) => block.id === id));
      const get = (field) => text(ms, id + '.' + field);
      parts.push('## ' + step.title, fence([
        'Faits : ' + get('faits'),
        'Contexte (asset / identité / heure / baseline) : ' + get('contexte'),
        'Hypothèse attaquant : ' + get('hypothese'),
        'ATT&CK : ' + (get('attack') || 'aucune technique claire à ce stade'),
        'Décision : ' + get('decision'),
        'Pourquoi : ' + get('pourquoi'),
        'Ce que tu ferais juste après : ' + get('suite')
      ].join('\n'), 'text'), answerMd(mission, ms, 'cp' + (i + 1)));
    });
    parts.push('## Débrief', answerMd(mission, ms, 'd1'), answerMd(mission, ms, 'd2'));
    if (text(ms, 'learned')) parts.push('## Après lecture des notes du mentor', text(ms, 'learned'));
    return parts.join('\n\n') + '\n';
  }

  function buildExport(mission, ms) {
    switch (mission.id) {
      case 'm1': return exportMission1(mission, ms);
      case 'm2': return exportMission2(mission, ms);
      case 'm3': return exportMission3(mission, ms);
      default: throw new Error('Mission inconnue : ' + mission.id);
    }
  }

  function exportBlock(block, ctx) {
    const { mission, ms } = ctx;
    const code = h('code', {});
    const missingBox = h('div', {});
    const box = h('section', { class: 'export' },
      h('h2', {}, block.title),
      missingBox,
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn primary', onclick: () => copyText(buildExport(mission, ms)) }, 'Copier le Markdown'),
        h('button', { type: 'button', class: 'btn', onclick: () => download(block.filename, buildExport(mission, ms), 'text/markdown') }, 'Télécharger ' + block.filename)),
      h('pre', { class: 'preview', tabindex: '0', 'aria-label': 'Aperçu du Markdown' }, code));
    box.dataset.export = '';
    box.refreshExport = () => {
      code.textContent = buildExport(mission, ms);
      const open = mission.steps.filter((step) => !step.blocks.includes(block) && !stepDone(step, ms));
      missingBox.replaceChildren(...(open.length ? [h('div', { class: 'callout warn' },
        h('h3', {}, 'Des étapes sont incomplètes'),
        h('p', {}, 'Tu peux exporter quand même. Les parties vides sont marquées dans le fichier. ',
          open.map((step, i) => [i ? ', ' : '', h('a', { href: '#/mission/' + mission.id + '/' + step.id }, step.short)]), '.'))]
        : [h('p', { class: 'inline-result ok' }, fr('Toutes les étapes sont complètes. Tu peux maintenant dire : « ' + mission.outcome + ' »'))]));
    };
    return box;
  }

  /* ---------- Démarrage ---------- */

  async function fetchData(path, asText) {
    const response = await fetch('data/' + path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(path + ' : HTTP ' + response.status);
    return asText ? response.text() : response.json();
  }

  function loadErrorView(err) {
    return h('section', {},
      h('h1', {}, 'Les données du lab ne se chargent pas'),
      h('p', {}, 'Le tableau de bord doit être ouvert depuis un petit serveur local, pas en double-cliquant sur le fichier. Dans un terminal, depuis la racine du dépôt :'),
      h('pre', { class: 'sample' }, 'cd dashboard\npython3 -m http.server 8765 --bind 127.0.0.1'),
      h('p', {}, 'Puis ouvre ', h('a', { href: 'http://127.0.0.1:8765' }, 'http://127.0.0.1:8765'), '.'),
      h('p', { class: 'muted' }, 'Détail : ' + err.message));
  }

  async function start() {
    try {
      const [quizzes, topics, missions, rule, sample] = await Promise.all([
        fetchData('quizzes.json'), fetchData('topics.json'), fetchData('missions.json'),
        fetchData('win_bruteforce_4625.yml', true), fetchData('sample_4625.json', true)
      ]);
      data.videos = quizzes.videos;
      data.topics = topics;
      data.missions = missions.missions;
      data.rule = rule;
      data.sample = sample;
      try { data.sources = await fetchData('sources.json'); } catch (err) { console.warn('sources.json absent : lance dashboard/sync.py.', err); }
    } catch (err) {
      main.replaceChildren(loadErrorView(err));
      return;
    }
    state = loadState();
    render();
    window.addEventListener('hashchange', () => render({ focus: '#main' }));
    // Garde deux onglets ouverts synchronisés.
    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY || event.key === null) { state = loadState(); render({ keepScroll: true }); }
    });
  }

  start();
}());