# Chapitres 6 et 7 — Tuning, triage, rapport

## 6. Tuning et faux positifs

Un **faux positif** n’est pas un échec moral : c’est de l’information. Le tuning consiste à :

1. Mesurer le taux de FP sur une fenêtre réelle.
2. Distinguer bruit attendu vs bug de logique.
3. Ajuster filtres (allowlist justifiée, seuils, enrichissement).
4. Documenter le changement dans Git (pourquoi).

Anti-patterns : supprimer la règle parce qu’elle « saoule » ; allowlist sans owner ni date de revue.

## 7. Triage Tier 1

Décisions possibles :

| Décision | Sens |
|---|---|
| NOTHING | Bruit attendu, justifié |
| CONSULT | Doute, besoin d’info |
| ESCALATE | Signal fort, IR / Tier 2 |

Chaque décision exige une **justification écrite** (quoi vu, pourquoi, prochaine action).

## Rapport d’incident (aperçu)

Structure minimale :

1. Résumé exécutif.
2. Timeline.
3. Impact / scope.
4. Actions prises.
5. Détections manquantes / améliorations (boucle Detection Engineering).

## Liens

- Vidéos : V12 (tuning), V13 (triage), V14 (rapport), V15 (synthèse).
- Examen : `exam/`.
