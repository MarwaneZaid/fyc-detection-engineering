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
| Statut | Procédure officielle Wazuh, **à tester par Jacques** sur une vraie machine | **Testé le 2026-12-15** (manager OK, indexer/dashboard KO attendus) |

> Cette revue n'a pas pu lancer Docker : les deux options restent à confirmer sur une machine réelle (#36).

## Prérequis

- Docker Desktop / Engine + Docker Compose v2 (commande `docker compose`).
- **8 Go RAM** alloués à Docker (4 Go minimum critique).
- Ports libres : `443`, `55000`, `1514`, `1515`.
- Linux (ou WSL2) : `sudo sysctl -w vm.max_map_count=262144` — l'indexer l'exige, sinon il s'arrête au démarrage.

## Option A — stack officielle Wazuh single-node

```bash
git clone --depth 1 -b v4.9.0 https://github.com/wazuh/wazuh-docker.git
cd wazuh-docker/single-node
docker compose -f generate-indexer-certs.yml run --rm generator   # génère les certificats
docker compose up -d
docker compose ps
```

- Premier démarrage : environ 1 à 3 minutes (l'indexer crée ses index).
- Dashboard : `https://localhost` (certificat self-signed → l'accepter en lab).
- Les identifiants par défaut sont ceux du README officiel de `wazuh-docker` : **lab uniquement**, jamais sur un réseau exposé. Ne les copie pas dans ce dépôt.

## Option B — compose léger de ce dépôt

```bash
cd docker
cp .env.example .env
# éditer .env : changer les mots de passe lab (le fichier .env n'est jamais commité)
docker compose pull
docker compose up -d
docker compose ps
```

Sans `.env`, Docker refuse de démarrer avec un message explicite (les mots de passe sont obligatoires). Attendre 1–3 min le premier boot.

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

## Piste à valider : tester une règle sans dashboard

Le manager embarque `wazuh-logtest`, qui montre quelle règle se déclenche pour un événement collé à la main :

```bash
docker compose exec -it wazuh.manager /var/ossec/bin/wazuh-logtest
```

Piste pour l'exercice 1 : coller l'événement de `evidence/sample_4625_wazuh.json` et noter la règle qui correspond (la règle Windows « échec de logon » a l'ID 60122 dans Wazuh ; **à vérifier dans ta version**). Si le format collé n'est pas reconnu, le noter dans la PR.

## Arrêt

```bash
docker compose down
# volumes (destructif, supprime les données du lab) :
# docker compose down -v
```

## Dépannage

| Symptôme | Piste |
|---|---|
| Containers OOM / exit | Augmenter la RAM de Docker à 8 Go |
| L'indexer s'arrête tout de suite (Linux) | `vm.max_map_count` trop bas : `sudo sysctl -w vm.max_map_count=262144` |
| Certificat HTTPS | Accepter le self-signed en lab |
| Rien n'écoute | `docker compose logs -f` |
| Port 443 pris | Changer le mapping `443:5601` dans le compose |
| Option B : indexer crash `certs/indexer.pem` | Normal : pas de certificats dans le compose léger. Utiliser l'option A |
| Option B : dashboard crash `dashboard-key.pem` | Idem. Pour l'exo 1, la preuve **API manager** (`curl …55000` → 401) suffit |
| Warning `linux/amd64` sur Mac ARM | Normal avec les images 4.9.0 ; plus lent via émulation. Le documenter dans la PR |

## Preuve minimale (testée)

Sur un cold start réel de l'option B (2026-12-15) :

- `wazuh.manager` répond : `curl -k …55000/` → **401** (écoute OK)
- `wazuh.indexer` / `wazuh.dashboard` échouent sans certificats → **attendu** avec ce compose
- Donc Exo 1 = prouver le manager + evidence 4625, pas « dashboard parfait »

## Note rôles

Le `docker-compose.yml` est un **point de départ pédagogique**. Jacques fige le cold start réel (#36) avec l'option A et met à jour ce README avec ce qu'il a vraiment testé.
