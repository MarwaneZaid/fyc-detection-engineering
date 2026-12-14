# Décision — Wazuh ou Elastic

**Issue :** #28  
**Statut :** **retenu — Wazuh**  
**Date :** 2026-12-06 (reco) · **figé :** 2026-12-15  
**Pilote :** Marwane (validation groupe)

## Contexte

Le lab doit être reproductible en Docker pour les exercices et les trois cas Windows (via agents / logs rejoués).

## Critères

| Critère | Poids |
|---|---|
| Coût / licence pour étudiants | élevé |
| Facilité cold start Docker | élevé |
| Doc règles / Sigma | moyen |
| Proximité marché (CV) | moyen |
| Charge maintenance groupe | élevé |

## Options

### Wazuh — **retenu**

- Open source, stack connue SOC/blue team.
- Cold start Docker documenté (`docker/`).
- Règles XML natives ; les règles Sigma du cours se convertissent vers une requête OpenSearch (l'indexer de Wazuh) avec pySigma et un pipeline de champs (`rules/pipelines/wazuh-windows.yml`, à valider dans le lab).
- Moins « enterprise marketing », très pédagogique.

### Elastic (ELK / Security) — alternative marché

- Très présent en entreprise.
- Plus lourd à dimensionner (RAM) pour machines étudiantes.
- Mentionné dans le poly comme alternative, **pas** le lab obligatoire.

## Décision retenue

**Lab FYC = Wazuh** (Docker, cold start, exercices 1–3).

Elastic reste cité dans le poly / les vidéos comme option marché (souvent cloud en entreprise).

## Note mentor — cloud vs on-premise

Le marché SOC/SIEM dépend du besoin client : beaucoup de **cloud**, on-prem encore présent mais moins la tendance. Le lab Wazuh local est un **choix pédagogique** ; les concepts (pipeline, règles, triage) s’appliquent aux deux modes.

## Checklist

- [x] Choix groupe : Wazuh
- [ ] Mentor OK noté sur #28 (si pas déjà)
- [ ] Jacques : figer / tester cold start (#36)
- [x] `docker/README.md` pointe Wazuh
