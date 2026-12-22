# Mission 3 — Triage d’alertes SOC Tier 1 (45 minutes)

**Durée estimée :** 45 à 60 min (dont **45 min max** de triage chronométré) · **Issue :** [#26](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/26) · **Barème :** /10  
**Branche Git :** `prenom/ex3-triage` · **Livrable :** `triage.md` à la racine de ta branche

---

## 1. Objectif

À la fin de cette mission, tu sais :

1. **Trier 3 alertes SIEM sous contrainte de temps** (45 minutes) en t’appuyant sur des faits vérifiables et du contexte, jamais au « feeling ».
2. **Choisir et justifier une décision Tier 1** (`NOTHING`, `CONSULT` ou `ESCALATE`) en formulant une hypothèse attaquant, le mapping MITRE ATT&CK pertinent et l’action immédiate suivante.
3. **Identifier ce qui doit être automatisé** (enrichissement, baseline, allowlist) pour réduire la fatigue d’alerte dans un SOC mature.

- **Vidéos du cours liées :** **V1** (SOC, rôles Tier 1 / Tier 2), **V13** (méthode de triage).
- **Techniques MITRE ATT&CK liées :** **T1110** (*Brute Force*), **T1003.001** (*OS Credential Dumping: LSASS Memory*), **T1021.001** (*Remote Services: Remote Desktop Protocol*).

---

## 2. Contexte / scénario

Tu es de garde **SOC Tier 1** chez **FYC Corp** pour une rotation de **45 minutes**. Trois alertes générées par les règles du dépôt (`rules/win_bruteforce_4625.yml`, `rules/win_lsass_access.yml`, `rules/win_rdp_sensitive.yml`) arrivent l’une après l’autre dans ta file. Tu dois les traiter **dans l’ordre, sans sauter d’alerte**, rédiger une fiche complète pour chacune afin qu’un analyste Tier 2 puisse reprendre le dossier en 30 secondes, puis livrer `triage.md` en Pull Request.

---

## 3. Prérequis

### Outils et fichiers de référence
- `git` ≥ 2.30 et un éditeur Markdown.
- Un chronomètre (**45 minutes** pour traiter les 3 alertes).
- **Vidéos à voir avant :** V1, V13 (Missions 1 et 2 recommandées).
- **Fichiers du dépôt à consulter** (ne pas ouvrir `exercises/03-alerte-triage/corrige.md` avant d’avoir terminé) :
  - `exercises/03-alerte-triage/triage.exemple.md` (exemple de mise en forme sur une autre alerte)
  - `exercises/01-lab-docker-github/evidence/sample_4625.json` (structure d’un événement `4625` pour le compte `svc_backup`)
  - `rules/win_bruteforce_4625.yml`, `rules/win_lsass_access.yml`, `rules/win_rdp_sensitive.yml` (logique et allowlists des 3 règles qui ont déclenché)

### Temps estimé par étape
| Étape | Contenu | Durée |
|---|---|---|
| Étape 1 | Branche Git, règles du jeu, lecture de `triage.exemple.md` | 5 min |
| Étape 2 | Triage Alerte 1 (4625/4624) + Checkpoint 1 | 12 min |
| Étape 3 | Triage Alerte 2 (LSASS) + Checkpoint 2 | 12 min |
| Étape 4 | Triage Alerte 3 (RDP compte sensible) + Checkpoint 3 | 12 min |
| Étape 5 | Débrief, création de `triage.md` et Pull Request | 10–15 min |

---

## 4. Étapes numérotées

### Étape 1 — Préparer ta branche et les règles du jeu (5 min)

Crée ta branche et consulte l’exemple de mise en forme (sans ouvrir `corrige.md`) :

```bash
# macOS / Linux (zsh ou bash) — Windows PowerShell : Get-Content exercises/03-alerte-triage/triage.exemple.md
git checkout main
git pull
git checkout -b prenom/ex3-triage
cat exercises/03-alerte-triage/triage.exemple.md
```

**Résultat attendu :** tu es sur `prenom/ex3-triage` et tu vois le format d’une fiche complète sur un cas différent (3 échecs `4625` pour `jdupont`).

#### Décisions autorisées (exactement l’une des 3)

| Décision | Équivalent SOC | Quand l’utiliser |
|---|---|---|
| **`NOTHING`** | Clôturer (*Close / Benign Positive*) | Le bruit est expliqué par des faits vérifiables (allowlist, astreinte, baseline) et tu expliques pourquoi. |
| **`CONSULT`** | Surveiller / enrichir (*Monitor / Investigate*) | Doute légitime que tu peux lever rapidement (vérification runbook, appel IT, enrichissement IP en < 15 min) avant d’escalader. |
| **`ESCALATE`** | Escalader Tier 2 (*Escalate*) | Signal fort, compte ou actif critique, hors allowlist, sans explication immédiate : tu remontes tout de suite. |

#### Canevas obligatoire (à remplir pour chacune des 3 alertes)

```text
Faits : …
Contexte (asset / identité / heure / baseline) : …
Hypothèse attaquant : …
ATT&CK (si pertinent) : …
Décision : NOTHING | CONSULT | ESCALATE
Pourquoi (3–5 lignes) : …
Ce que tu ferais juste après : …
```

**Règles du jeu :**
1. Lance ton chronomètre (**45 minutes**).
2. Lis **une alerte à la fois** et rédige sa fiche complète avant de lire la suivante.
3. L’important est la solidité du **raisonnement** (faits + contexte + suite), pas de deviner un mot magique.

---

### Étape 2 — Alerte 1 : Rafale 4625 puis 4624 (12 min)

**Fichiers de contexte liés :** `rules/win_bruteforce_4625.yml` et `exercises/01-lab-docker-github/evidence/sample_4625.json`.

**Données de l’alerte :**
- **Événements :** 40 × Windows Security **`4625`** (échecs) suivis de 1 × **`4624`** (succès).
- **Source :** jump host **connu** `10.0.0.10` (présent dans `filter_jump` de `rules/win_rdp_sensitive.yml`).
- **Compte :** `svc_backup` (compte de service).
- **Heure :** **03:00** — astreinte / tâche planifiée **documentée** dans le runbook.

**Aide interactive (si tu hésites) :**
1. Le compte est-il humain ou machine (service) ?
2. La source `10.0.0.10` est-elle connue et autorisée ?
3. L’horaire nocturne est-il expliqué par un processus métier documenté ?

**Résultat attendu :** une fiche complète (les 7 champs remplis) avec décision justifiée en 3 à 5 lignes et action concrète pour la suite.

**Si ça bloque :** relis la distinction entre bruit attendu (baseline connue) et anomalie non expliquée ; si un élément du runbook te semble manquant ou douteux, demande-toi ce que tu vérifierais avant de clôturer.

**Checkpoint 1** — Dans quel cas précis passerais-tu de `NOTHING` à `CONSULT` sur cette alerte ?

---

### Étape 3 — Alerte 2 : Accès mémoire à LSASS (12 min)

**Fichier de contexte lié :** `rules/win_lsass_access.yml` (et droits `GrantedAccess` décrits en commentaire de la règle).

**Données de l’alerte :**
- **Événement :** Sysmon EventID **`10`** (*ProcessAccess*).
- **Processus cible :** `lsass.exe`.
- **Processus source :** `powershell.exe`.
- **Session :** **utilisateur standard** (pas administrateur IT).
- **Allowlist :** **hors** allowlist EDR / maintenance documentée.

**Aide interactive (si tu hésites) :**
1. `powershell.exe` sous un compte utilisateur standard qui lit `lsass.exe` : signal faible ou signal fort ?
2. Que cherche presque toujours un attaquant lorsqu’il accède à la mémoire de `lsass.exe` ?

**Résultat attendu :** une fiche complète (les 7 champs), technique ATT&CK identifiée avec précision, décision cohérente et actions immédiates d’escalade/confinement à proposer au Tier 2.

**Si ça bloque :** relis l’en-tête de `rules/win_lsass_access.yml` pour retrouver la technique ATT&CK et les processus légitimes habituellement allowlistés.

**Checkpoint 2** — Cite la technique (et sous-technique) MITRE ATT&CK probable (numéro et nom).

---

### Étape 4 — Alerte 3 : RDP vers un compte sensible (12 min)

**Fichier de contexte lié :** `rules/win_rdp_sensitive.yml` (jump hosts attendus : `10.0.0.10` et `10.0.0.11`).

**Données de l’alerte :**
- **Événement :** Windows Security **`4624`**, `LogonType` **`10`** (*RemoteInteractive* / RDP).
- **Compte cible :** `finance-adm` (suffixe `-adm`, compte à privilèges).
- **IP source :** **inconnue** (absente des jump hosts `10.0.0.10` / `10.0.0.11`).
- **Heure :** **heures ouvrées**.

**Aide interactive (si tu hésites) :**
1. Pourquoi le compte `finance-adm` est-il considéré comme sensible ?
2. Une IP inconnue en heures ouvrées implique-t-elle forcément une attaque, ou peut-il exister une explication légitime (nouveau jump host, VPN admin, dépannage) ?
3. Si tu hésites entre `CONSULT` et `ESCALATE`, quel enrichissement précis demandes-tu en moins de 15 minutes ?

**Résultat attendu :** une fiche complète (les 7 champs), technique ATT&CK RDP identifiée, décision argumentée et liste courte de vérifications immédiates (propriétaire de l’IP, ticket de changement, activité post-logon).

**Si ça bloque :** demande-toi quel risque tu prends en attendant 2 heures face à une session RDP ouverte sur un compte `-adm` depuis une IP non reconnue.

**Checkpoint 3** — `CONSULT` vs `ESCALATE` : quel critère simple utilises-tu pour trancher en Tier 1 ?

---

### Étape 5 — Débrief, fichier `triage.md` et Pull Request (10–15 min)

Rassemble dans un fichier **`triage.md` à la racine de ta branche** :
1. Tes **3 fiches complètes** (Alertes 1, 2 et 3).
2. Un **Débrief** (**8 à 10 lignes max**) couvrant :
   - Quelle alerte était la plus ambiguë, et pourquoi ?
   - Qu’est-ce que tu automatiserais dans un SOC mature pour aider le Tier 1 sur ces 3 cas ?
   - Tes réponses courtes aux **checkpoints 1 à 3**.

Commite et pousse ta branche :

```bash
git status -sb
git add triage.md
git commit -m "exo3: triage Tier 1 des 3 alertes (prénom)"
git push -u origin prenom/ex3-triage
```

**Résultat attendu :** seul `triage.md` est ajouté à la racine de `prenom/ex3-triage` et poussé sur GitHub.

**Si ça bloque :** vérifie que tu n’as pas modifié `exercises/03-alerte-triage/corrige.md` ou `triage.exemple.md` par erreur (`git diff`).

---

## 5. Livrables

- **Branche :** `prenom/ex3-triage`
- **Fichier dans le dépôt :** `triage.md` à la racine du dépôt sur ta branche.
- **Titre de la PR :** `[Exo 3] Triage Tier 1 — Prénom`
- **Contenu de la PR (template `.github/pull_request_template.md`) :**
  1. `## Livrable` : `Exercice 3 — Triage Tier 1 (triage.md)`.
  2. `## Relu par un membre du groupe` : prénom du relecteur.
  3. `## Ce que le mentor doit regarder` : l’alerte sur laquelle tu as le plus hésité.
  4. Résumé en 3 lignes de tes décisions (Alerte 1 / Alerte 2 / Alerte 3) et lien vers `triage.md`.
  5. `## Definition of Done` cochée.

---

## 6. Critères de réussite (Definition of Done)

- [ ] Branche dédiée `prenom/ex3-triage` avec `triage.md` à la racine.
- [ ] Exercice réalisé en 45 min max sans consulter `corrige.md` avant la fin.
- [ ] 3 fiches complètes contenant les **7 champs obligatoires** (`Faits`, `Contexte`, `Hypothèse attaquant`, `ATT&CK`, `Décision`, `Pourquoi`, `Ce que tu ferais juste après`).
- [ ] Décisions prises exclusivement parmi `NOTHING`, `CONSULT`, `ESCALATE` et justifiées par des faits (pas au « feeling »).
- [ ] Techniques ATT&CK pertinentes citées (au minimum `T1003.001` et `T1021.001`).
- [ ] Débrief (8–10 lignes max) + réponses aux checkpoints 1–3 inclus dans `triage.md`.
- [ ] PR remplie avec le template du dépôt et relue par un pair.

---

## 7. Barème (/10)

| Critère | Points | Détail |
|---|---|---|
| Décisions cohérentes | **4** | Alerte 1 `NOTHING` ou `CONSULT` justifié (**1**), Alerte 2 `ESCALATE` (**1,5**), Alerte 3 `ESCALATE` ou `CONSULT` avec enrichissement < 15 min (**1,5**) |
| Justifications + fiches | **4** | 3 fiches complètes avec les 7 champs (**3**), raisonnement factuel fondé sur le contexte, pas au « feeling » (**1**) |
| ATT&CK + débrief | **2** | `T1003.001` et `T1021.001` correctement cités (**1**), débrief pertinent + checkpoints 1–3 (**1**) |

---

## 8. Pour aller plus loin (optionnel)

1. **Comparer après coup avec `corrige.md`** : une fois ta PR rédigée, ouvre `exercises/03-alerte-triage/corrige.md` et ajoute en bas de `triage.md` une section facultative « Ce que je modifierais après relecture » sans effacer tes décisions initiales.
2. **Rédiger un mini-playbook d’enrichissement** : pour l’alerte 3 (`finance-adm` en RDP), liste les 3 requêtes exactes (AD, CMDB/jump hosts, historique 4624/4625 des 24 h) qu’un SOAR pourrait exécuter automatiquement avant qu’un analyste Tier 1 n’ouvre le ticket.
