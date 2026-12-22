# Lab Docker — cold start

**Issue :** [#36](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/36) (responsable Labs : Jacques)  
**Stack retenue :** **Wazuh** — décision #28 (`decisions/2026-wazuh-vs-elastic.md`)  
**Version figée :** Wazuh **4.9.0** (images et dépôt officiel `wazuh-docker`, tag `v4.9.0`).

## Deux façons de démarrer

| | Option A — stack officielle (lab complet) | Option B — compose léger du dépôt |
|---|---|---|
| Contenu | manager + indexer + dashboard avec certificats | manager seul utilisable |
| Dashboard web | Oui | Non (l'indexer et le dashboard plantent sans certificats) |
| Pour quoi faire | Exercices 2 et 3, vidéos V2 et V12 | Exercice 1 (preuve API manager) |
| Statut | **Testé le 2026-12-15** sur Mac Apple Silicon (Docker Desktop, 8 Go) : manager, indexer, dashboard OK. À refaire par Jacques sur sa machine (#36) | **Testé le 2026-12-15** : manager OK (API → 401) ; indexer/dashboard KO attendus |

> Test du 2026-12-15 : Mac M-series (Docker Desktop 29, 8 Go, images amd64 émulées). Option A : API manager en 401 et dashboard en 302 après environ **4 minutes**, environ **2,7 Go de RAM** utilisés (indexer 1,5 Go, manager 0,8 Go, dashboard 0,4 Go). Ça reste à confirmer sur Linux / Windows (#36).

## Prérequis

- Docker Desktop / Engine + Docker Compose v2 (commande `docker compose`).
- **8 Go RAM** alloués à Docker (4 Go minimum critique).
- Ports libres : `443`, `55000`, `1514`, `1515`.
- Linux (ou WSL2) : `sudo sysctl -w vm.max_map_count=262144` — l'indexer l'exige, sinon il s'arrête au démarrage. **Pas nécessaire avec Docker Desktop sur Mac** (la VM a déjà 262144).
- `jq` (pour l'étape logtest ci-dessous).

## Option A — stack officielle Wazuh single-node

```bash
git clone --depth 1 -b v4.9.0 https://github.com/wazuh/wazuh-docker.git
cd wazuh-docker/single-node
docker compose -f generate-indexer-certs.yml run --rm generator   # génère les certificats
docker compose up -d
docker compose ps
```

- Premier démarrage : compter **environ 4 minutes** sur un Mac Apple Silicon (images amd64 émulées), probablement moins sur Linux x86. Le téléchargement des images (environ 8 Go sur disque) s'ajoute au premier lancement.
- Les messages `platform (linux/amd64) does not match ... arm64` et `the attribute version is obsolete` sont normaux.
- Dashboard : `https://localhost` (certificat self-signed → l'accepter en lab). Test : `curl -k -o /dev/null -w "%{http_code}\n" https://localhost/` → **302** (redirection vers la page de login).
- API du manager : `curl -k -o /dev/null -w "%{http_code}\n" https://localhost:55000/` → **401**.
- Les identifiants par défaut sont ceux du README officiel de `wazuh-docker` : **lab uniquement**, jamais sur un réseau exposé. Ne les copie pas dans ce dépôt.

## Option B — compose léger de ce dépôt

```bash
cd docker
cp .env.example .env
# éditer .env : changer les mots de passe lab (le fichier .env n'est jamais commité)
# API_PASSWORD doit avoir 8+ caractères avec majuscule, minuscule, chiffre ET symbole,
# sinon le manager redémarre en boucle (Error 5007 - Insecure user password).
# Ton .env date d'avant l'ajout de API_USERNAME / API_PASSWORD ? Recopie ces deux lignes depuis .env.example.
docker compose pull
docker compose up -d
docker compose ps
```

Sans `.env` (ou si `API_PASSWORD` manque), Docker refuse de démarrer avec un message explicite. Attendre environ 3 min : le manager répond en 401 sur le port 55000 ; l'indexer et le dashboard redémarrent en boucle (voir dépannage).

## Vérification (pour Exercice 1)

```bash
# Conteneurs
docker compose ps

# Logs si un service redémarre en boucle
docker compose logs --tail=80 wazuh.manager

# API du manager (certificat self-signed accepté avec -k)
curl -k -o /dev/null -w "%{http_code}\n" https://localhost:55000/
```

Un code **401** veut dire : le manager écoute et demande une authentification. C'est le résultat attendu (une réponse 403 est aussi acceptée).

## Contenu pédagogique (lié aux exos)

| Étape | Quoi | Exo |
|---|---|---|
| 1 | Manager up (et dashboard avec l'option A) | #24 Exo 1 |
| 2 | Lire / rejouer un 4625 (`exercises/01-.../evidence/`) | #24 |
| 3 | Convertir et discuter une règle `rules/` (Sigma → OpenSearch, voir `rules/README.md`) | #25 Exo 2 |
| 4 | Triage Tier 1 sur alertes fictives | #26 Exo 3 |

## Tester une règle sans dashboard : wazuh-logtest (option A, testé)

Le manager embarque `wazuh-logtest` : on colle un événement, il dit quel décodeur et quelle règle se déclenchent.

**1. Préparer la ligne à coller** (le fichier est joli sur plusieurs lignes et contient une clé `_comment` ; logtest veut **une seule ligne**) :

```bash
# depuis la racine du dépôt FYC
jq -c 'del(._comment)' exercises/01-lab-docker-github/evidence/sample_4625_wazuh.json
```

**2. Lancer logtest et coller la ligne** (depuis `wazuh-docker/single-node`) :

```bash
docker compose exec wazuh.manager /var/ossec/bin/wazuh-logtest
# coller la ligne, Entrée ; Ctrl+C pour quitter
```

**Résultat attendu au premier essai (normal, pas une erreur) :** décodeur `json`, règle **1002** niveau 2 « Unknown problem somewhere in the system ». Pourquoi : `wazuh-logtest` n'utilise pas le décodeur interne `windows_eventchannel` (celui que Wazuh applique aux événements d'un agent Windows). Or toutes les règles Windows 60xxx (dont 60122) l'exigent.

**3. Contournement pour le lab seulement** : déclarer un décodeur de test qui porte ce nom, puis relancer logtest (pas de redémarrage nécessaire) :

Le `grep -q` rend la commande idempotente : relancée, elle n'ajoute pas le décodeur une deuxième fois.

```bash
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

Résultat : décodeur `windows_eventchannel`, règle **60122** niveau 5 « Logon Failure - Unknown user or bad password », MITRE **T1531** (le mapping ATT&CK de Wazuh pour 60122 ; le brute force T1110 vient de la règle de corrélation 60204 ou de 100100). Ce décodeur est un outil de test : ne le recopie pas en production.

**4. Tester une règle de corrélation** : dans la même session logtest, colle la même ligne 10 fois. Avec la règle 100100 de la vidéo V12, la 10e ligne donne la règle 100100 niveau 10. Les alertes de logtest ne sont **pas** écrites dans `alerts.json` (seulement les vrais événements).

## Arrêt

```bash
docker compose down
# volumes (destructif, supprime les données du lab, dont les règles / décodeurs ajoutés) :
# docker compose down -v
```

Option A : à lancer dans `wazuh-docker/single-node`. Option B : dans `docker/`.

## Dépannage

| Symptôme | Piste |
|---|---|
| Containers OOM / exit | Augmenter la RAM de Docker à 8 Go |
| L'indexer s'arrête tout de suite (Linux) | `vm.max_map_count` trop bas : `sudo sysctl -w vm.max_map_count=262144` |
| Certificat HTTPS | Accepter le self-signed en lab |
| Rien n'écoute | `docker compose logs -f` |
| Port 443 pris | Changer le mapping `443:5601` dans le compose |
| Option B : le manager redémarre en boucle, log `Error 5007 - Insecure user password provided` | `API_PASSWORD` trop simple. Il faut 8+ caractères avec majuscule, minuscule, chiffre et symbole |
| Option B : `required variable API_PASSWORD is missing a value` | Ton `.env` est ancien : ajouter `API_USERNAME` et `API_PASSWORD` depuis `.env.example` |
| logtest : règle 1002 au lieu de 60122 | Normal sans le décodeur de test (voir « wazuh-logtest ») |
| Option B : indexer crash `certs/indexer.pem` | Normal : pas de certificats dans le compose léger. Utiliser l'option A |
| Option B : dashboard crash `dashboard-key.pem` | Idem. Pour l'exo 1, la preuve **API manager** (`curl …55000` → 401) suffit |
| Warning `linux/amd64` sur Mac ARM | Normal avec les images 4.9.0 ; plus lent via émulation. Le documenter dans la PR |

## Preuve minimale (testée)

Option A (2026-12-15, Mac Apple Silicon) : 3 conteneurs Up, API → 401, dashboard → 302, logtest OK (60122), corrélation 100100 OK.

Sur un cold start réel de l'option B (2026-12-15, après correction du mot de passe API) :

- `wazuh.manager` répond : `curl -k …55000/` → **401** (écoute OK, environ 3 min)
- `wazuh.indexer` / `wazuh.dashboard` échouent sans certificats → **attendu** avec ce compose
- Donc Exo 1 = prouver le manager + evidence 4625, pas « dashboard parfait »

## Note rôles

Le `docker-compose.yml` est un **point de départ pédagogique**. Jacques fige le cold start réel (#36) avec l'option A et met à jour ce README avec ce qu'il a vraiment testé.
