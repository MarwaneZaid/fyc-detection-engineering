# Décision — Wazuh ou Elastic

**Issue :** #28  
**Statut proposé :** recommandation groupe → validation mentor  
**Date :** 2026-12-06  
**Pilote :** Marwane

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

### Wazuh

- Open source, stack connue SOC/blue team.
- Cold start Docker documenté.
- Règles XML + possibilités d’intégration Sigma via pipelines.
- Moins « enterprise marketing », très pédagogique.

### Elastic (ELK / Security)

- Très présent en entreprise.
- Plus lourd à dimensionner (RAM) pour machines étudiantes.
- Excellent pour ECS / detections, mais courbe et coût ops plus élevés pour le groupe.

## Recommandation

**Retenir Wazuh** pour le lab FYC (cold start, coût, charge).

Elastic reste mentionné dans le poly comme alternative marché, sans être le lab obligatoire.

## Décision

- [ ] Validé en séance (date : ____)
- [ ] Mentor OK
- [ ] Mise à jour `docker/README.md` + issue #36
