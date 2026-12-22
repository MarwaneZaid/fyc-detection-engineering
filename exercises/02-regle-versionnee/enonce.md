# Mission 2 — Écrire, valider et versionner une règle de détection

**Durée estimée :** 60 à 90 min · **Issue :** [#25](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/25) · **Barème :** /10  
**Branche Git :** `prenom/ex2-rule` · **Fichier de départ :** `rules/win_bruteforce_4625.yml`

---

## 1. Objectif

À la fin de cette mission, tu sais :

1. **Formuler une hypothèse de détection testable** et la mapper au référentiel **MITRE ATT&CK** avant d’écrire du YAML.
2. **Modifier ou étendre une règle Sigma** (règle de base + corrélation), documenter ses faux positifs et la valider automatiquement avec `sigma check` et `sigma convert` vers OpenSearch/Wazuh.
3. **Concevoir un plan de test rejouable** comportant un cas positif (vrai positif) et un contrôle négatif (trafic normal / faux positif), puis livrer le tout par Pull Request.

- **Vidéos du cours liées :** **V7** (méthode de détection), **V8** (écrire une règle Sigma), **V9** (brute force / password spray).
- **Techniques MITRE ATT&CK liées :** **T1110** (*Brute Force*, tactic *Credential Access* — sous-techniques **T1110.001** *Password Guessing*, **T1110.003** *Password Spraying*) et, en cas de succès `4624` après échecs, **T1078** (*Valid Accounts*).

---

## 2. Contexte / scénario

Au SOC de **FYC Corp**, la règle existante `rules/win_bruteforce_4625.yml` génère des alertes dès qu’une adresse IP cumule 10 échecs `4625` en 5 minutes. Les analystes Tier 1 se plaignent de faux positifs récurrents (comptes de service, scanners internes) et font remarquer que la règle ne distingue pas un bruit inoffensif d’un brute force qui réussit (`4624` juste après). Tu es chargé(e) de proposer une amélioration propre, justifiée, validée par `sigma-cli` et prête pour revue en PR.

---

## 3. Prérequis

### Outils et fichiers
- **Mission 1** terminée (lab Wazuh compris ; pas besoin qu’il tourne pendant l’écriture Sigma, utile pour le test plan).
- `git` ≥ 2.30.
- `python3` (version **3.11 à 3.13 recommandée** pour `sigma-cli`).
- `sigma-cli` et `pysigma-backend-opensearch` (installés à l’étape C dans un environnement virtuel `.venv`).
- Fichiers du dépôt : `rules/win_bruteforce_4625.yml`, `rules/pipelines/wazuh-windows.yml`, `rules/README.md`.
- **Vidéos à voir avant :** V7, V8, V9.

### Temps estimé par étape
| Étape | Contenu | Durée |
|---|---|---|
| Atelier | Lecture critique de `rules/win_bruteforce_4625.yml` | 5–10 min |
| Étape A | Branche Git + rédaction de l’hypothèse | 10 min |
| Étape B | Mapping MITRE ATT&CK | 10 min |
| Étape C | Modification YAML + `sigma check` + `sigma convert` | 25–30 min |
| Étape D | Plan de test (vrai positif + contrôle négatif) | 15 min |
| Étape E | Pull Request et relecture | 10–15 min |

---

## 4. Étapes numérotées

### Atelier préliminaire — Lire la règle avant d’y toucher (5–10 min)

Affiche le fichier sans le modifier :

```bash
# macOS / Linux (zsh ou bash) — Windows PowerShell : Get-Content rules/win_bruteforce_4625.yml
cat rules/win_bruteforce_4625.yml
```

Le fichier contient **deux documents YAML** séparés par `---` :
1. Une règle de base (`name: fyc_win_failed_logon`) qui capture les `EventID: 4625` hors sources locales (`-`, `::1`, `127.0.0.1`).
2. Une règle de **corrélation** (`type: event_count`) qui alerte à partir de `gte: 10` échecs groupés par `IpAddress` en `5m`.

Réponds au brouillon à ces 4 questions (tu les peaufineras dans ta PR) :
1. En une phrase : *que cherche cette règle ?*
2. Quelle technique MITRE ATT&CK correspond ?
3. Cite **un** faux positif réaliste en entreprise.
4. **Piège pédagogique :** la règle compte uniquement les échecs (`4625`). Elle ne vérifie pas s’il y a un **succès (`4624`)** juste après, alors que c’est ce signal qui rend l’alerte critique. Comment peux-tu le traiter (dans la règle ou au triage) ?

---

### Étape A — Créer ta branche et poser l’hypothèse (10 min)

Crée ta branche depuis `main` :

```bash
git checkout main
git pull
git checkout -b prenom/ex2-rule
git branch --show-current
```

**Résultat attendu :** `prenom/ex2-rule`.

Complète ensuite ce **canevas d’hypothèse** (3 phrases max, obligatoire dans la PR) :

```text
SI [comportement observé dans les logs : événements, source, volume, fenêtre]
ALORS [risque ou intention de l'attaquant]
PARCE QUE [justification technique ou métier]
ON DÉTECTE AVEC [EventID, champs, filtre/seuil]
```

*Exemple de départ (à améliorer selon ton choix, ne pas recopier tel quel) :*  
« SI une même IP génère de nombreux échecs `4625` puis un succès `4624` en quelques minutes, ALORS une attaque par brute force ou password spray a probablement réussi… »

**Checkpoint A** — Quelle est la différence entre une **hypothèse** et une **règle** ?

---

### Étape B — Mapper MITRE ATT&CK avant de toucher au YAML (10 min)

1. Ouvre [attack.mitre.org](https://attack.mitre.org/) (ou ta fiche de poly).
2. Identifie et note pour ta PR :
   - **Tactic** (*le pourquoi*, ex. `Credential Access`).
   - **Technique / sous-technique** (*le comment*, ex. `T1110` Brute Force, `T1110.001` Password Guessing ou `T1110.003` Password Spraying).
3. Vérifie le format des tags Sigma : minuscules et **tirets** (ex. `attack.credential-access`, `attack.t1110` — jamais d’underscore).

**Checkpoint B** — Pourquoi mappe-t-on ATT&CK **avant** de toucher au YAML ?

---

### Étape C — Modifier la règle, la valider (`sigma check`) et la convertir (`sigma convert`) (25–30 min)

#### 1. Choisis une amélioration (au moins une)

| Option | Modification proposée | Point d’attention |
|---|---|---|
| **1** | **Filtrer `LogonType`** dans la règle de base (ex. exclure `LogonType: 5`, comptes de service) | Précise quel angle mort potentiel tu crées et pourquoi il est acceptable |
| **2** | **Ajuster le seuil ou `timespan`** (ex. `gte: 20` sur `10m`) | **Justifie** par une baseline réaliste ; interdit de mettre un seuil absurde (`> 0` sur 24 h) |
| **3** | **Allowlist d’IP de jump host** (ex. `10.0.0.10`) | Allowlist **précise** (pas un `/16`), documentée avec responsable et date de revue |
| **4** | **Nouvelle variante `rules/fyc-*.yml`** (ex. corrélation `temporal_ordered` : échecs `4625` puis succès `4624`) | Passe `sigma check`, mais **ne se convertit pas** vers OpenSearch : documente cette limite dans la PR |

#### 2. Contraintes techniques obligatoires
- Chaque règle a un `id` au format **UUID v4** (tu peux en générer un avec `python3 -c "import uuid; print(uuid.uuid4())"`).
- Tags ATT&CK avec **tirets** (`attack.credential-access`, `attack.t1110`).
- Champ `timespan` (et **non** `timeframe`) dans une règle `correlation`.
- Au moins **2 faux positifs** réalistes dans `falsepositives` (pense à mettre entre guillemets toute ligne contenant ` : ` en YAML).
- La `description` doit refléter exactement ce que fait la `condition`.

#### 3. Installer `sigma-cli` dans un environnement virtuel

```bash
# macOS / Linux (zsh ou bash)
python3 -m venv .venv
source .venv/bin/activate
pip install sigma-cli pysigma-backend-opensearch
```

> **Windows (PowerShell) :** remplace `source .venv/bin/activate` par `.\.venv\Scripts\Activate.ps1`.  
> **Important :** ajoute `.venv/` à `.git/info/exclude` ou ne le stage jamais dans Git.

#### 4. Valider la syntaxe et les règles Sigma

```bash
sigma check rules/*.yml
```

**Résultat attendu :**
```text
=== Summary ===
Found 0 errors, 0 condition errors and 0 issues.
No rule errors found.
No condition errors found.
No validation issues found.
```

#### 5. Convertir la règle vers OpenSearch (Wazuh)

```bash
sigma convert -t opensearch_lucene -p rules/pipelines/wazuh-windows.yml -s rules/win_bruteforce_4625.yml
```

**Résultat attendu :** une requête JSON OpenSearch contenant `data.win.system.eventID:4625`, un filtre temporel `range` sur `@timestamp` (ex. `now-300s`) et une agrégation `aggs` sur `data.win.eventdata.ipAddress` avec `params.count >= 10` (ou ton nouveau seuil).

*(Si tu as choisi l’option 4 avec `temporal_ordered`, teste `sigma convert` sur `rules/win_bruteforce_4625.yml` et explique dans ta PR que le backend OpenSearch ne convertit pas encore `temporal_ordered`.)*

**Si ça bloque :**
- `IdentifierExistenceIssue` : il manque un champ `id: <uuid>` sur une des règles.
- Erreur `pip install` sous Python 3.14+/3.15 : crée le venv avec `python3.13 -m venv .venv` (ou `python3.12`).
- Erreur YAML autour d’un `:` dans une description ou un faux positif : entoure la chaîne de guillemets doubles `"..."`.

**Mini-jeu (2 phrases dans ta PR) :** explique à un camarade en 30 secondes pourquoi ton changement **réduit le bruit** sans créer un angle mort critique.

**Checkpoint C** — « Mute la règle » vs « tuner la règle » : quelle différence pour le SOC ?

---

### Étape D — Rédiger un plan de test rejouable en lab (15 min)

Écris un plan de test que n’importe quel membre du groupe peut rejouer sur son lab Wazuh (toujours uniquement sur ton lab, jamais sur un système tiers). Il doit couvrir **un vrai positif** et **un contrôle négatif** :

```text
1. Préparer : lab Wazuh 4.9.0 actif, règle chargée (ou requête OpenSearch prête), compte de test fictif (ex. svc_test), audit Windows 4625 actif.
2. Cas positif (vrai positif) : rejouer N × 4625 (ex. 15 × 4625, ou au-dessus de ton seuil) depuis la même IpAddress 10.50.3.88 en moins de 5 min (+ 1 × 4624 si pertinent).
3. Résultat attendu (positif) : alerte OUI (règle déclenchée, IP 10.50.3.88 regroupée).
4. Contrôle négatif (faux positif / trafic normal) :
   - 1 seul 4625 isolé depuis 10.50.3.88 → alerte NON ;
   - 15 × 4625 correspondant à ton filtre (ex. LogonType 5 ou IP jump host allowlistée) → alerte NON.
5. Si ça échoue : vérifier le mapping de champs (data.win.eventdata.ipAddress), le format de l'événement dans wazuh-logtest et le seuil/timespan.
```

**Checkpoint D** — À quoi sert le **contrôle négatif** ?

---

### Étape E — Commiter et ouvrir ta Pull Request (10–15 min)

Vérifie ton diff et l’absence de `.venv/` avant de pousser :

```bash
git status -sb
git diff rules/
git add rules/
git commit -m "exo2: amélioration règle 4625 (prénom)"
git push -u origin prenom/ex2-rule
```

**Résultat attendu :** seuls tes fichiers sous `rules/` sont commités (aucun `.venv/` ni `.env`).

---

## 5. Livrables

- **Branche :** `prenom/ex2-rule`
- **Fichier(s) dans le dépôt :**
  - `rules/win_bruteforce_4625.yml` modifié (options 1 à 3) **ou** nouvelle règle `rules/fyc-<nom>.yml` (option 4).
- **Titre de la PR :** `[Exo 2] Amélioration règle 4625 — Prénom`
- **Contenu de la PR (template `.github/pull_request_template.md`) :**
  1. `## Livrable` : `Exercice 2 — Règle versionnée (option X)`.
  2. `## Relu par un membre du groupe` : prénom du relecteur.
  3. `## Ce que le mentor doit regarder` : ton choix d’option et ton compromis bruit/couverture.
  4. **Hypothèse** (canevas SI / ALORS / PARCE QUE / ON DÉTECTE AVEC) + réponse au piège pédagogique `4625` sans `4624`.
  5. **Mapping ATT&CK** (tactic + technique).
  6. **Sorties collées** de `sigma check rules/*.yml` et `sigma convert -t opensearch_lucene …`.
  7. **Faux positifs** (≥ 2) + mini-jeu 30 secondes.
  8. **Plan de test** (positif + contrôle négatif).
  9. **Checkpoints A à D** (réponses courtes).
  10. `## Definition of Done` cochée.

---

## 6. Critères de réussite (Definition of Done)

- [ ] Branche dédiée `prenom/ex2-rule` (aucun `.venv/` commité).
- [ ] Hypothèse rédigée selon le canevas + mapping ATT&CK cohérent.
- [ ] Piège pédagogique (`4625` sans `4624`) identifié et adressé (règle ou critère de triage).
- [ ] `sigma check rules/*.yml` passe avec **0 erreur, 0 issue** (sortie collée dans la PR).
- [ ] `sigma convert -t opensearch_lucene -p rules/pipelines/wazuh-windows.yml` testé et collé (ou limite `temporal_ordered` documentée pour l’option 4).
- [ ] Au moins 2 faux positifs documentés dans la règle, pas de seuil absurde.
- [ ] Plan de test rejouable incluant un vrai positif et un contrôle négatif.
- [ ] Checkpoints A–D remplis et PR relue par un pair.

---

## 7. Barème (/10)

| Critère | Points | Détail |
|---|---|---|
| Hypothèse + ATT&CK | **3** | Canevas complet et testable (**1,5**), tactic + technique ATT&CK justifiées + piège `4624` nommé (**1,5**) |
| Qualité règle / diff | **4** | YAML propre, `sigma check` à 0 erreur/0 issue (**2**), pertinence du changement + cohérence `description`/`condition` + `sigma convert` (**2**) |
| FP + test plan + checkpoints | **3** | ≥ 2 faux positifs réalistes + mini-jeu (**1**), test plan positif + négatif (**1**), checkpoints A–D réfléchis (**1**) |

---

## 8. Pour aller plus loin (optionnel)

1. **Convertir les deux autres règles du dépôt** : lance `sigma convert -t opensearch_lucene -p rules/pipelines/wazuh-windows.yml -s` sur `rules/win_lsass_access.yml` et `rules/win_rdp_sensitive.yml`, et compare la façon dont le pipeline mappe `category: process_access` (Sysmon Event ID 10) par rapport à `service: security`.
2. **Tester une détection de password spray** : dans `win_bruteforce_4625.yml`, comment adapterais-tu la corrélation (`type: value_count`) pour alerter quand une même IP échoue sur **10 `TargetUserName` distincts** en 5 minutes (T1110.003) ?
