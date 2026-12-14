# Chapitres 6 et 7 — Tuning, triage, rapport

## 6. Tuning et faux positifs

Un **faux positif** n’est pas un échec moral : c’est de l’information. Le tuning consiste à :

1. Mesurer le taux de FP sur une fenêtre réelle.
2. Distinguer bruit attendu vs bug de logique.
3. Ajuster filtres (allowlist justifiée, seuils, enrichissement).
4. Documenter le changement dans Git (pourquoi).

Anti-patterns : supprimer la règle parce qu’elle « saoule » ; allowlist sans owner ni date de revue.

Mesures utiles : le **nombre d’alertes**, la **précision** (vrais positifs ÷ (vrais positifs + faux positifs)) et le **rappel** (part des vraies attaques effectivement détectées). On change une seule chose à la fois, avant / après, sur la même durée.

Avec Wazuh : une règle personnalisée s’écrit dans `local_rules.xml` (IDs à partir de 100000) ; pour régler une règle existante (ex. 60204 « Multiple Windows Logon Failures »), on la redéfinit avec `overwrite="yes"`. Voir la vidéo V12.

## 7. Triage Tier 1

Décisions possibles :

| Décision | Sens |
|---|---|
| NOTHING | Bruit attendu, justifié |
| CONSULT | Doute, besoin d’info |
| ESCALATE | Signal fort, IR / Tier 2 |

Chaque décision exige une **justification écrite** (quoi vu, pourquoi, prochaine action).

Dans un SOC mature, une partie de ce travail est automatisée : tri des faux positifs connus, qualification de l’alerte, collecte du contexte (compte, IP, historique) avant que l’analyste n’ouvre l’alerte. L’analyste garde les décisions difficiles.

## 7. Rapport d’incident (aperçu)

Structure minimale :

1. Résumé exécutif.
2. Timeline.
3. Impact / scope.
4. Actions prises.
5. Détections manquantes / améliorations (boucle Detection Engineering).

## Liens

- Vidéos : V12 (tuning), V13 (triage). V14 (rapport) et V15 (synthèse) sont optionnelles (décision #29).
- Modèle : `rapport/rapport incident/rapport_incident_template.md`.
- Examen : `exam/`.
