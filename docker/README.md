# Lab Docker — cold start

**Issue :** [#36](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/36) (responsable Labs : Jacques)  
**Stack recommandée :** Wazuh — voir `decisions/2026-wazuh-vs-elastic.md` (#28)

## Prérequis

- Docker Desktop / Engine + Compose
- **8 Go RAM** alloués à Docker (4 Go minimum critique)
- Ports libres : `443`, `55000`, `1514`, `1515`

## Démarrage rapide

```bash
cd docker
cp .env.example .env
# éditer .env : changer les mots de passe lab
docker compose pull
docker compose up -d
docker compose ps
```

Attendre 1–3 min le premier boot (indexer + manager).

## Vérification (pour Exercice 1)

```bash
# Conteneurs
docker compose ps

# Logs si un service restart en boucle
docker compose logs --tail=80 wazuh.manager

# API manager (accepte self-signed)
curl -k -o /dev/null -w "%{http_code}\n" https://localhost:55000/
```

- UI dashboard : `https://localhost` (certificat self-signed → accepter en lab).
- Identifiants : `.env` / `.env.example` — **lab only**, jamais en prod / démo publique non contrôlée.

## Contenu pédagogique (lié aux exos)

| Étape | Quoi | Exo |
|---|---|---|
| 1 | Manager / dashboard up | #24 Exo 1 |
| 2 | Déposer / rejouer un 4625 (`exercises/01-.../evidence/`) | #24 |
| 3 | Brancher / discuter une règle `rules/` (Sigma → backend à documenter) | #25 Exo 2 |
| 4 | Triage Tier 1 sur alertes fictives | #26 Exo 3 |

## Arrêt

```bash
docker compose down
# volumes (destructif) :
# docker compose down -v
```

## Dépannage

| Symptoôme | Piste |
|---|---|
| Containers OOM / exit | Augmenter RAM Docker à 8 Go |
| Certificat HTTPS | Accepter self-signed en lab |
| Rien n’écoute | `docker compose logs -f` |
| Port 443 pris | Changer le mapping `443:5601` dans le compose |

## Note rôles

Le `docker-compose.yml` est un **point de départ pédagogique**. Jacques affine le cold start réel (#36) après validation mentor du choix SIEM (#28). Les énoncés / corrigés des exercices sont dans `exercises/`.
