# Mission 1 — Faire vivre le lab Wazuh

**Durée :** 90–120 min · **Issue :** [#24](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/24) · **/10**  
**Tu apprends à :** démarrer un SIEM pédagogique, vérifier qu’il répond, déposer une preuve de log, tracer ton travail dans Git.

> Stack : **Wazuh** (`docker/README.md`). Branche : `prenom/ex1-lab`.

---

## Avant de commencer (2 min)

Coche mentalement :

- [ ] Docker Desktop / Engine tourne (idéalement **8 Go RAM**)
- [ ] Tu as cloné le dépôt FYC
- [ ] Tu as lu `docker/README.md` une fois sans tout lancer

**Vidéos à voir avant :** V2 (SIEM), V5 (logs Windows).

**Question d’échauffement** (écris 1 phrase dans ta PR plus tard) :  
*Pourquoi un analyste a besoin d’un endroit **central** pour les logs, plutôt que d’ouvrir chaque machine ?*

---

## Étape A — Branche Git (5 min)

1. Crée et bascule : `git checkout -b prenom/ex1-lab`
2. Vérifie que tu n’es pas sur `main` pour tes essais.

**Checkpoint A** — Qu’est-ce qu’on évite en travaillant sur une branche dédiée ?

---

## Étape B — Cold start Wazuh (20–40 min)

Suis `docker/README.md`. Pour cet exercice, l'**option B** (compose léger du dépôt) suffit :

```bash
cd docker
cp .env.example .env
# change les mots de passe lab dans .env (ce fichier n'est jamais commité)
docker compose pull
docker compose up -d
docker compose ps
```

**Résultat attendu :** `docker compose ps` liste les 3 services ; `wazuh.manager` est en état `running`. `wazuh.indexer` et `wazuh.dashboard` peuvent redémarrer en boucle (pas de certificats dans ce compose) : c'est normal. Si tu veux le dashboard, utilise l'**option A** du README (stack officielle).

**À faire :**

- [ ] `docker compose ps` collé (même si indexer/dashboard restart)
- [ ] Tu attends 1–3 min le premier boot
- [ ] Si un service boucle : `docker compose logs --tail=80 <service>` + 5 lignes d’analyse dans la PR

**Astuce lab (testée)** : le compose de départ peut planter **indexer/dashboard** (certs manquants, #36).  
Ce n’est **pas** un échec de Mission 1 si le **manager** répond (étape C).

**Checkpoint B** — Si un conteneur restart en boucle, quelle commande regardes-tu en premier ?

---

## Étape C — Prouver que le lab répond (15 min)

**Preuve attendue (API)** — obligatoire :

```bash
curl -k -o /dev/null -w "%{http_code}\n" https://localhost:55000/
```

Note le code HTTP dans la PR (**401/403 = OK** : le manager écoute).

**Résultat attendu :** une ligne avec `401` (le manager répond mais demande une authentification). Un `000` ou une erreur de connexion veut dire que le manager n'écoute pas : regarde `docker compose logs --tail=80 wazuh.manager`.

**Bonus UI** (si le dashboard est up après #36) :  
`https://localhost` — capture floutée, pas de secrets.

- [ ] Code HTTP API collé dans la PR
- [ ] (Bonus) capture UI

**Checkpoint C** — Un SIEM qui « tourne » sans règle utile, qu’est-ce qu’il te donne quand même ? (1 mot / 1 idée)

---

## Étape D — Evidence 4625 (20 min)

Un event **4625** = échec d’ouverture de session Windows.

1. Ouvre `exercises/01-lab-docker-github/evidence/sample_4625.json`
2. Soit tu le **modifies** (IP / user / timestamp anonymisés), soit tu déposes ton export
3. Champs **obligatoires** : `Timestamp`, `IpAddress`, `TargetUserName`, `EventID`

**Mini-défi :** change l’heure pour un créneau « bizarre » (ex. 03:14) — tu t’en serviras en exo 3.

**Bonus (si tu as du temps) :** `evidence/sample_4625_wazuh.json` est le même événement au format que Wazuh produit pour les journaux Windows (`win.system`, `win.eventdata`). Colle-le (sur **une seule ligne** : voir la commande `jq` dans `docker/README.md`) dans `wazuh-logtest` et note le décodeur et la règle qui correspondent. Ce bonus n'est pas noté ; s'il ne marche pas, décris ce que tu as vu.

- [ ] Fichier dans `evidence/` (pas de noms réels, pas d’IP publiques)

**Checkpoint D** — Tout seul, un 4625 est-il déjà une attaque ? Pourquoi ?

---

## Étape E — PR pédagogique (15 min)

Ouvre une PR avec le template du dépôt. Dans la description :

1. Ta phrase d’échauffement  
2. Réponses courtes aux checkpoints A–D (2–3 lignes chacune max)  
3. « Ce qui a marché / bloqué » (**10 lignes max**)  
4. Lien ou chemin de ta preuve (UI / curl) + evidence

- [ ] Pas de `.env` avec vrais mots de passe
- [ ] Template rempli

---

## Barème

| Critère | Points |
|---|---|
| Lab up + preuve | 4 |
| Evidence 4625 OK | 3 |
| PR + checkpoints réfléchis | 3 |

## Ce que tu sauras dire après

« J’ai démarré Wazuh, j’ai prouvé qu’il répond, j’ai déposé un log 4625 anonymisé, et j’ai tracé ça dans Git. »
