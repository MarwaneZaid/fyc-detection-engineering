# Mission 1 — Faire vivre le lab Wazuh et tracer une preuve

**Durée estimée :** 90 à 120 min · **Issue :** [#24](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/24) · **Barème :** /10  
**Branche Git :** `prenom/ex1-lab` · **Stack :** Wazuh **4.9.0** (`docker/README.md`)

---

## 1. Objectif

À la fin de cette mission, tu sais :

1. **Démarrer et vérifier** un SIEM pédagogique Wazuh 4.9.0 en local avec Docker Compose (et diagnostiquer un conteneur qui boucle via ses logs).
2. **Prouver par une mesure technique** que l’API REST du manager Wazuh répond (HTTP `401`/`403`) sans exposer de secrets.
3. **Préparer, anonymiser et versionner** un log Windows Security `4625` valide en JSON dans une Pull Request propre sur GitHub.

- **Vidéos du cours liées :** **V2** (SIEM), **V5** (logs Windows).
- **Technique MITRE ATT&CK liée :** **T1110** (*Brute Force*, tactic *Credential Access*) — l’événement `4625` est la matière première des détections de l’exercice 2.

---

## 2. Contexte / scénario

Tu rejoins l’équipe **Detection Engineering** de **FYC Corp** (domaine Windows `FYCLAB`, serveur `lab-win-01.fyc.local`). Avant d’écrire la moindre règle de détection pour le SOC, chaque ingénieur doit disposer d’un lab SIEM local fonctionnel, prouver que le manager répond et déposer un échantillon d’événement `4625` anonymisé dans le dépôt Git. Tu travailles sur une branche dédiée afin que ton travail soit relu en PR avant tout merge sur `main`.

---

## 3. Prérequis

### Outils et ressources machine
- **Docker Desktop** (macOS / Windows) ou **Docker Engine** (Linux) + **Docker Compose v2** (`docker compose version` ≥ 2.x).
- **RAM allouée à Docker :** **8 Go recommandés** (4 Go minimum critique ; la stack complète consomme ~2,7 Go en régime stable).
- **Disque libre :** ~8 Go pour les images Wazuh 4.9.0.
- **Ports locaux libres :** `443`, `1514`, `1515`, `55000` (plus `9200` en option A).
- **CLI :** `git` ≥ 2.30, `curl` ≥ 7.x, `jq` ≥ 1.6 (utilisé pour valider le JSON et pour le bonus `wazuh-logtest`).
- **Linux / WSL2 uniquement :** exécuter `sudo sysctl -w vm.max_map_count=262144` (requis par l’indexer ; déjà actif dans Docker Desktop sur macOS).
- **Vidéos à voir avant :** V2, V5.

### Temps estimé par étape
| Étape | Contenu | Durée |
|---|---|---|
| Préparation | Vérification RAM, ports, question d’échauffement | 5 min |
| Étape A | Création de la branche Git | 5 min |
| Étape B | Cold start Wazuh (Option B ou Option A) | 25–40 min |
| Étape C | Preuve API manager (+ dashboard si Option A) | 15 min |
| Étape D | Evidence 4625 anonymisée (+ bonus `wazuh-logtest`) | 20 min (+15 min bonus) |
| Étape E | Pull Request et relecture | 15 min |

---

## 4. Étapes numérotées

### Préparation — Vérifier la machine (5 min)

Vérifie que Docker tourne, que la RAM allouée suffit et que les ports Wazuh sont libres.

```bash
# macOS / Linux (zsh ou bash)
docker --version
docker compose version
docker info --format '{{.MemTotal}}'
lsof -iTCP:443,1514,1515,55000,9200 -sTCP:LISTEN
```

> **Windows (PowerShell) :** remplace `lsof` par `netstat -ano | findstr ":443 :1514 :1515 :55000 :9200"`.

**Résultat attendu :**
- `Docker Compose version v2.x` (ou supérieur).
- `MemTotal` ≥ `8000000000` (~8 Go ; minimum `4000000000`).
- `lsof` (ou `netstat`) ne retourne **aucune ligne** (les ports sont libres).

**Si ça bloque :** si `docker info` échoue avec *Cannot connect to the Docker daemon* ou *Docker Desktop is manually paused*, démarre ou reprends (*Resume*) Docker Desktop. Si un port est déjà pris, arrête le service concurrent avant de continuer.

**Question d’échauffement** *(1 phrase à recopier dans ta PR)* :  
*Pourquoi un analyste a-t-il besoin d’un endroit **central** pour les logs, plutôt que d’ouvrir chaque machine ?*

---

### Étape A — Créer ta branche Git (5 min)

Depuis la racine du dépôt cloné, isole ton travail sur une branche dédiée (remplace `prenom` par ton prénom en minuscules, sans accent).

```bash
git checkout main
git pull
git checkout -b prenom/ex1-lab
git branch --show-current
```

**Résultat attendu :**
```text
prenom/ex1-lab
```

**Si ça bloque :** si `git checkout -b` indique que la branche existe déjà, bascule dessus avec `git checkout prenom/ex1-lab`.

**Checkpoint A** — Qu’est-ce qu’on évite en travaillant sur une branche dédiée plutôt que directement sur `main` ?

---

### Étape B — Cold start Wazuh : choisir Option B ou Option A (25–40 min)

> **Règle absolue : ne lance JAMAIS Option A et Option B en même temps.** Les deux stacks utilisent les mêmes ports (`443`, `1514`, `1515`, `55000`) et doubleraient la RAM consommée.

| | **Option B — Compose léger du dépôt** | **Option A — Stack officielle `wazuh-docker` v4.9.0** |
|---|---|---|
| Où | `docker/` dans ce dépôt | Clone séparé (`~/labs/wazuh-docker/single-node`) |
| Ce qui tourne | `wazuh.manager` seul (indexer/dashboard bouclent sans certificats : normal) | `wazuh.manager` + `wazuh.indexer` + `wazuh.dashboard` (avec certificats) |
| Suffit pour Exo 1 ? | **Oui** (preuve API `401`) | **Oui** + dashboard web + recommandé pour Exos 2–3 |

#### Voie 1 — Option B (compose léger du dépôt, suffit pour Exo 1)

```bash
cd docker
cp .env.example .env
# Édite .env dans ton éditeur : change les mots de passe lab.
# Règle Wazuh : API_PASSWORD doit contenir 8+ caractères avec majuscule,
# minuscule, chiffre ET symbole (sinon Error 5007 et redémarrage en boucle).
# Ne commite JAMAIS le fichier .env.
docker compose pull
docker compose up -d
docker compose ps
```

**Résultat attendu (après 1 à 3 min) :** `docker compose ps` liste les 3 services et `wazuh.manager` est `Up` / `running`. `wazuh.indexer` et `wazuh.dashboard` peuvent être en `Restarting` (absence de certificats dans ce compose léger) : **ce n’est pas un échec de la mission**.

#### Voie 2 — Option A (stack officielle complète avec dashboard)

```bash
mkdir -p ~/labs
git clone --depth 1 -b v4.9.0 https://github.com/wazuh/wazuh-docker.git ~/labs/wazuh-docker
cd ~/labs/wazuh-docker/single-node
docker compose -f generate-indexer-certs.yml run --rm generator
docker compose up -d
docker compose ps
```

> **Identifiants dashboard (Option A) :** utilise les identifiants par défaut indiqués dans le README officiel de `wazuh-docker` (**lab uniquement**, ne les recopie jamais dans ce dépôt). Coupe la stack (`docker compose down`) avant de te connecter à un Wi-Fi public.

**Résultat attendu (après ~4 min sur Mac Apple Silicon) :** les 3 conteneurs (`single-node-wazuh.manager-1`, `single-node-wazuh.indexer-1`, `single-node-wazuh.dashboard-1`) sont `Up`.

**Si ça bloque :**
- Erreur `required variable API_PASSWORD is missing a value` (Option B) : vérifie que `docker/.env` existe et contient `API_USERNAME` et `API_PASSWORD` (voir `docker/.env.example`).
- `wazuh.manager` boucle avec `Error 5007 - Insecure user password` : renforce `API_PASSWORD` (maj + min + chiffre + symbole) puis `docker compose down -v && docker compose up -d`.
- Indexer KO sous Linux/WSL2 : applique `sudo sysctl -w vm.max_map_count=262144`.
- Pour diagnostiquer n’importe quel conteneur qui boucle : `docker compose logs --tail=80 <service>` (et colle 5 lignes d’analyse dans ta PR).

**Checkpoint B** — Si un conteneur redémarre en boucle, quelle commande regardes-tu en premier ?

---

### Étape C — Prouver que le lab répond (15 min)

Un conteneur `Up` ne prouve pas que le service écoute. Interroge l’API REST du manager (le flag `-k` accepte le certificat self-signed du lab) :

```bash
# Preuve obligatoire (Option A et Option B)
curl -k -o /dev/null -w "%{http_code}\n" https://localhost:55000/
```

**Résultat attendu :**
```text
401
```
Un code **`401`** (ou `403`) est le résultat attendu : le manager écoute et exige une authentification.

Si tu as choisi l’**Option A**, valide aussi le dashboard et l’indexer :

```bash
# Bonus Option A : dashboard (attendu 302) et indexer (attendu 401)
curl -k -o /dev/null -w "%{http_code}\n" https://localhost/
curl -k -o /dev/null -w "%{http_code}\n" https://localhost:9200/
```

> **Bonus UI (Option A) :** ouvre `https://localhost`, accepte le certificat self-signed, connecte-toi et fais une capture **floutée** (aucun mot de passe ni donnée réelle visible).

**Si ça bloque :** un code `000` ou *Connection refused* signifie que le manager n’a pas fini de démarrer (attends 1 à 2 min) ou a crashé : lance `docker compose logs --tail=80 wazuh.manager`.

**Checkpoint C** — Un SIEM qui « tourne » sans aucune règle utile, qu’est-ce qu’il t’apporte quand même ? (1 mot / 1 idée)

---

### Étape D — Préparer l’evidence Windows 4625 (20 min)

Un événement Windows Security **`4625`** correspond à un échec d’ouverture de session.

1. Ouvre le modèle fourni : `exercises/01-lab-docker-github/evidence/sample_4625.json`. Il est horodaté en heure de bureau (`2026-12-06T10:42:07.000Z`).
2. Modifie-le (ou dépose ton propre export anonymisé) en vérifiant la présence des **4 champs obligatoires** : `EventID` (`4625`), `Timestamp`, `IpAddress`, `TargetUserName`.
3. **Mini-défi :** change `Timestamp` pour un créneau nocturne/inhabituel (ex. `2026-12-06T03:14:22.000Z`) — ce type d’horaire te servira pour le triage en mission 3.
4. **Anonymisation stricte :** uniquement des IP privées (`10.x.x.x`, `192.168.x.x`) et des noms fictifs ; **aucune IP publique, aucun nom réel, aucun secret**.
5. Valide la syntaxe JSON :

```bash
# depuis la racine du dépôt FYC
jq empty exercises/01-lab-docker-github/evidence/sample_4625.json && echo "JSON OK"
```

**Résultat attendu :**
```text
JSON OK
```

**Si ça bloque :** si `jq` signale *parse error*, vérifie les virgules en fin de ligne et les guillemets doubles autour des clés/valeurs. (Sur Windows sans `jq`, utilise `python3 -m json.tool exercises/01-lab-docker-github/evidence/sample_4625.json > /dev/null`.)

#### Bonus non noté — Rejouer l’événement dans `wazuh-logtest` (+15 min, testé en Option A)

`exercises/01-lab-docker-github/evidence/sample_4625_wazuh.json` contient le même événement au format Wazuh (`win.system`, `win.eventdata`). `wazuh-logtest` exige **une seule ligne JSON** sans la clé `_comment`.

```bash
# 1. Depuis la racine du dépôt FYC : afficher l'événement sur une seule ligne
jq -c 'del(._comment)' exercises/01-lab-docker-github/evidence/sample_4625_wazuh.json
```

```bash
# 2. Depuis le dossier du compose (ex. ~/labs/wazuh-docker/single-node) : lancer logtest
docker compose exec wazuh.manager /var/ossec/bin/wazuh-logtest
# Colle la ligne générée à l'étape 1, appuie sur Entrée, puis Ctrl+C pour quitter.
```

**Résultat attendu (premier essai, sans décodeur de test — normal) :**
```text
**Phase 2: Completed decoding.
    name: 'json'
**Phase 3: Completed filtering (rules).
    id: '1002'
    level: '2'
    description: 'Unknown problem somewhere in the system.'
```
*Pourquoi ?* `wazuh-logtest` n’applique pas le décodeur interne `windows_eventchannel` (réservé aux agents Windows), alors que les règles Windows `60xxx` l’exigent.

```bash
# 3. Contournement lab uniquement (idempotent grâce à grep -q, voir docker/README.md)
docker compose exec wazuh.manager bash -c 'grep -q windows_eventchannel /var/ossec/etc/decoders/local_decoder.xml || cat >> /var/ossec/etc/decoders/local_decoder.xml <<EOF
<decoder name="windows_eventchannel">
  <parent>json</parent>
  <use_own_name>true</use_own_name>
  <type>ossec</type>
  <prematch>"providerName"</prematch>
  <plugin_decoder>JSON_Decoder</plugin_decoder>
</decoder>
EOF'
```

Relance `wazuh-logtest` et recolle la même ligne :

**Résultat attendu (avec le décodeur de test) :**
```text
**Phase 2: Completed decoding.
    name: 'windows_eventchannel'
**Phase 3: Completed filtering (rules).
    id: '60122'
    level: '5'
    description: 'Logon Failure - Unknown user or bad password'
```
Note ce que tu as observé dans ta PR (ce bonus n’est pas noté ; ne recopie jamais ce décodeur de test en production).

**Checkpoint D** — Tout seul, un événement `4625` est-il déjà une attaque ? Pourquoi ?

---

### Étape E — Commiter et ouvrir ta Pull Request (15 min)

Vérifie qu’aucun fichier `.env` n’apparaît avant de commiter :

```bash
git status -sb
git add exercises/01-lab-docker-github/evidence/
git commit -m "exo1: evidence 4625 anonymisée (prénom)"
git push -u origin prenom/ex1-lab
```

**Résultat attendu :** `git status` ne montre aucun `docker/.env`, le push réussit et GitHub propose un lien pour créer la PR vers `main`.

**Si ça bloque :** si `docker/.env` apparaît dans `git status`, ne le commite surtout pas (il est normalement ignoré par `.gitignore`) ; retire-le de l’index avec `git reset HEAD docker/.env`.

---

## 5. Livrables

- **Branche :** `prenom/ex1-lab`
- **Fichier(s) dans le dépôt :**
  - `exercises/01-lab-docker-github/evidence/sample_4625.json` (modifié et anonymisé, ou ton propre export JSON dans `exercises/01-lab-docker-github/evidence/`)
- **Titre de la PR :** `[Exo 1] Lab Wazuh + evidence 4625 — Prénom`
- **Contenu de la PR (en suivant `.github/pull_request_template.md`) :**
  1. `## Livrable` : `Exercice 1 — Lab Wazuh + evidence 4625` + ta phrase d’échauffement.
  2. `## Relu par un membre du groupe` : prénom du relecteur.
  3. `## Ce que le mentor doit regarder` : point technique ou blocage principal.
  4. **Preuves :** sortie de `docker compose ps`, code HTTP de `curl …:55000/` (`401`/`403`), lien vers ton fichier `evidence/`, et éventuellement capture UI floutée / résultat `wazuh-logtest`.
  5. **Réponses aux checkpoints A à D** (2 à 3 lignes max chacun).
  6. **« Ce qui a marché / bloqué »** (10 lignes max, avec 5 lignes d’analyse de logs si un service a bouclé).
  7. `## Definition of Done` cochée.

---

## 6. Critères de réussite (Definition of Done)

- [ ] Branche dédiée `prenom/ex1-lab` (aucun commit direct sur `main`).
- [ ] Preuve de démarrage : sortie de `docker compose ps` collée dans la PR.
- [ ] Preuve réseau : `curl -k … https://localhost:55000/` retourne `401` (ou `403`).
- [ ] Fichier dans `exercises/01-lab-docker-github/evidence/` valide en JSON (`jq empty` OK), contenant `EventID: 4625`, `Timestamp` (créneau inhabituel), `IpAddress` et `TargetUserName`, sans donnée réelle ni IP publique.
- [ ] Aucun fichier `.env` ni identifiant dans l’historique Git ou dans la PR.
- [ ] Échauffement, checkpoints A–D et section « Ce qui a marché / bloqué » remplis dans le template de PR, relu par un pair.

---

## 7. Barème (/10)

| Critère | Points | Détail |
|---|---|---|
| Lab up + preuve | **4** | `docker compose ps` collé (**1**), code HTTP `401`/`403` sur `:55000` (**2**), analyse courte si un service boucle ou précision Option A/B (**1**) |
| Evidence 4625 OK | **3** | 4 champs obligatoires + JSON valide (**2**), anonymisation stricte + horaire adapté (**1**) |
| PR + checkpoints réfléchis | **3** | Template PR complet et propre, sans secret (**1**), réponses réfléchies aux checkpoints A–D (**2**) |

---

## 8. Pour aller plus loin (optionnel)

1. **Rejouer une corrélation dans `wazuh-logtest`** : avec le décodeur de test actif, colle la ligne `sample_4625_wazuh.json` **10 fois** dans la même session `wazuh-logtest` et observe le passage de la règle unitaire `60122` à une règle de corrélation (comme la règle `100100` de la vidéo V12).
2. **Sécuriser ton lab local** : vérifie sur quelles interfaces écoutent tes ports Docker (`lsof -iTCP:55000 -sTCP:LISTEN`) et prends le réflexe de lancer `docker compose down` dès que tu quittes ton réseau de confiance.
