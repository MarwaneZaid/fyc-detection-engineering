# Exercice 1 — Lab Docker + GitHub

**Durée indicative :** 90–120 min  
**Issue :** [#24](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/24)  
**Prérequis :** `docker/README.md` (cold start) + compte GitHub sur le dépôt

## Objectif

Démarrer le lab, prouver que tu peux collecter ou rejouer un log Windows, et tracer ton travail dans Git.

## Consignes

1. Cloner le dépôt FYC et créer une branche `prenom/ex1-lab`.
2. Suivre `docker/README.md` (cold start Wazuh ou stack retenue après #28).
3. Vérifier l’UI / API : capture d’écran **ou** commande `curl` documentée (voir section Vérif du README docker).
4. Déposer un log d’exemple Windows **4625** dans `exercises/01-lab-docker-github/evidence/` (anonymisé).
   - Tu peux partir de `evidence/sample_4625.json` et le modifier, ou fournir ton propre export.
   - Champs minimum : `Timestamp`, `IpAddress`, `TargetUserName`, `EventID`.
5. Ouvrir une PR avec le template `.github/PULL_REQUEST_TEMPLATE.md`.

## Livrable

- PR + fichier evidence + **10 lignes max** « ce qui a marché / bloqué » dans la description PR.

## Critères

| Critère | Points |
|---|---|
| Lab up (preuve UI ou curl) | 4 |
| Evidence log 4625 anonymisé | 3 |
| PR propre (pas de secret, template) | 3 |

## Hors scope

- Ne pas committer `.env` avec mots de passe réels.
- Ne pas pousser d’IP publiques / noms réels d’entreprise.
