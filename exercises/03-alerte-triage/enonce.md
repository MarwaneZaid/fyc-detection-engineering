# Mission 3 — Tu es Tier 1 pendant 45 minutes

**Durée :** 45–60 min · **Issue :** [#26](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/26) · **/10**  
**Tu apprends à :** décider vite **avec justification**, lier ATT&CK, éviter le « feeling » sans contexte.

> Prérequis : vidéos V1 (SOC / tiers) et V13 (triage) ; Missions 1–2 utiles. Branche : `prenom/ex3-triage`.  
> Décisions autorisées : `NOTHING` | `CONSULT` | `ESCALATE`

---

## Règles du jeu

1. Tu lis **une alerte à la fois** (ne saute pas aux suivantes).  
2. Pour chaque alerte tu remplis la **fiche** ci-dessous.  
3. Tu n’as **pas** le corrigé sous les yeux.  
4. L’important : le **raisonnement**, pas le mot magique.

### Fiche obligatoire (par alerte)

```text
Faits : …
Contexte (asset / identité / heure / baseline) : …
Hypothèse attaquant : …
ATT&CK (si pertinent) : …
Décision : NOTHING | CONSULT | ESCALATE
Pourquoi (3–5 lignes) : …
Ce que tu ferais juste après : …
```

---

## Alerte 1 — Rafale 4625 puis 4624

Lis seulement ceci, puis remplis la fiche :

- 40× **4625** puis 1× **4624**
- Source : jump host **connu** `10.0.0.10`
- Compte : `svc_backup` (service)
- Heure : **03:00** — astreinte **documentée** dans le runbook

**Aide interactive (optionnelle)** — si tu bloques, réponds d’abord :

1. Le compte est-il humain ou machine ?  
2. La source est-elle dans l’allowlist ?  
3. L’heure est-elle expliquée par un process métier ?

- [ ] Fiche alerte 1

**Checkpoint 1** — Dans quel cas tu passerais de NOTHING à CONSULT ici ?

---

## Alerte 2 — Accès LSASS

- Sysmon EventID **10** (ProcessAccess)
- Cible : `lsass.exe`
- Source : `powershell.exe`
- Session **utilisateur standard** (pas admin IT)
- **Hors** allowlist EDR / maintenance

**Aide interactive :**

1. LSASS + PowerShell user : signal faible ou fort ?  
2. Que cherche souvent un attaquant en touchant LSASS ?

- [ ] Fiche alerte 2

**Checkpoint 2** — Cite une technique ATT&CK probable (numéro ou nom).

---

## Alerte 3 — RDP compte sensible

- **4624**, LogonType **10** (RDP)
- Compte : `finance-adm`
- IP **inconnue** (pas dans les jump hosts)
- Heures ouvrées

**Aide interactive :**

1. Le compte est-il sensible ? Pourquoi ?  
2. Une IP inconnue en heures ouvrées = forcément attaque ?  
3. Que demandes-tu comme enrichissement en 15 min si tu hésites ?

- [ ] Fiche alerte 3

**Checkpoint 3** — CONSULT vs ESCALATE : quel critère simple utilises-tu ?

---

## Débrief (obligatoire dans la PR)

En 8–10 lignes max :

1. Quelle alerte était la plus ambiguë ? Pourquoi ?  
2. Qu’est-ce que tu automatiserais dans un SOC mature pour t’aider sur ces 3 cas ?  
3. Réponses checkpoints 1–3

---

## Livrable

Fichier `triage.md` à la racine de `prenom/ex3-triage` :

- 3 fiches complètes  
- Débrief  

Tu peux t’inspirer de la **forme** de `triage.exemple.md` (c'est une autre alerte que les trois de l'exercice).

---

## Barème

| Critère | Points |
|---|---|
| Décisions cohérentes | 4 |
| Justifications + fiches | 4 |
| ATT&CK + débrief | 2 |

## Ce que tu sauras dire après

« En Tier 1 j’ai décidé avec des faits, du contexte et ATT&CK — pas au feeling — et je sais quand automatiser vs escalader. »
