# Corrigé — Mission 1

## Échauffement

Centraliser les logs permet de **corréler** (voir une rafale sur plusieurs machines / dans le temps) sans ouvrir chaque hôte à la main.

## Checkpoints

| # | Attendu (ordre d’idée) |
|---|---|
| A | Isoler le travail, revue en PR, ne pas casser `main` |
| B | `docker compose logs` (ou logs du service qui boucle) |
| C | **Visibilité** / collecte — pas encore de « détection utile » sans bonnes règles |
| D | **Non** — un échec de mdp arrive tous les jours ; c’est le **contexte** (volume, succès après, source) qui compte |

## Réponses détaillées

- **A** — Une branche isole ton travail : tu peux casser, corriger et faire relire sans toucher à `main`.
- **B** — `docker compose logs --tail=80 <service>` : on lit d'abord la fin des logs du service qui boucle.
- **C** — De la **visibilité** : les logs sont centralisés et cherchables. Sans règle, il n'y a pas encore d'alerte utile.
- **D** — Non. Un échec de mot de passe arrive tous les jours. Ce qui compte : le volume, la source, et un succès juste après.

## Preuve lab

- `docker compose ps` collé  
- `curl -k …55000` → **401** attendu (403 accepté) : le manager écoute et demande une authentification  
- Indexer/dashboard en crash certs : **acceptable** sur le compose pédagogique actuel (documenter + pointer #36)  
- Capture dashboard = bonus seulement

## Evidence

Au minimum EventID 4625 + Timestamp + IpAddress + TargetUserName, anonymisés.  
`sample_4625.json` est un modèle acceptable s’il est adapté (idéalement timestamp « bizarre » pour l’exo 3).

## Bonus logtest

Si l'étudiant a testé `sample_4625_wazuh.json` dans `wazuh-logtest`, résultat vérifié sur Wazuh 4.9.0 : sans réglage, logtest décode en `json` et déclenche la règle **1002** (niveau 2, « Unknown problem somewhere in the system ») : c'est normal, logtest n'utilise pas le décodeur Windows interne. Avec le décodeur de test de `docker/README.md`, on obtient la règle **60122** (niveau 5, « Logon Failure - Unknown user or bad password »). Les deux réponses sont acceptables si l'étudiant décrit honnêtement ce qu'il a vu et comprend pourquoi 1002 n'est pas la bonne règle : le bonus n'est pas noté.

## Barème indicatif (/10)

| Critère | Détail des points |
|---|---|
| Lab up + preuve (ps + code HTTP) | 4 : `ps` collé (1), code 401/403 (2), analyse si un service boucle (1) |
| Evidence 4625 | 3 : champs obligatoires (2), anonymisation (1) |
| PR + checkpoints | 3 : template (1), checkpoints A–D réfléchis (2) |

## Erreurs fréquentes

- Commit de `.env` secrets  
- IP / noms réels  
- « Lab up » sans aucune preuve  
- Abandon parce que le dashboard ne s’ouvre pas (alors que l’API manager répond)  
- Checkpoints laissés vides (l’exo est pédagogique : on veut le raisonnement)
