# Barème — Examen final (75 min, /20)

Conforme à la consigne ESGI : A — QCM 30 %, B — Mapping 25 %, C — Conception 25 %, D — Triage 20 %. Le détail des réponses attendues est dans `corrige.md`.

| Partie | Poids | Points | Détail |
|---|---|---|---|
| A — QCM | 30 % | **6** | 20 questions × 0,3 |
| B — Mapping | 25 % | **5** | B1 : 1 · B2 : 1,5 · B3 : 1,5 · B4 : 1 |
| C — Conception | 25 % | **5** | C1 : 1 · C2 : 1 · C3 : 1,5 · C4 : 1 · C5 : 0,5 |
| D — Triage | 20 % | **4** | D1 : 1 · D2 : 3 |
| **Total** | **100 %** | **20** | |

## Partie A — QCM (6 points)

- Question à réponse unique (A1, A2, A4 à A13, A15 à A18, A20) : 0,3 si juste, 0 sinon.
- Question à réponses multiples (A3, A14, A19) : 0,3 si toutes les bonnes réponses sont cochées et aucune mauvaise ; 0,15 s'il manque une seule bonne réponse sans mauvaise cochée ; 0 sinon.
- Pas de point négatif.

## Partie B — Mapping (5 points)

| Question | Points | Répartition |
|---|---|---|
| B1 — Password spraying | 1 | Technique + tactic : 0,5 · justification par les champs : 0,5 |
| B2 — LSASS | 1,5 | T1003.001 + tactic : 0,5 · Sysmon 10 / TargetImage / GrantedAccess : 0,5 · contexte (SourceImage, utilisateur standard, pas de ticket) : 0,5 |
| B3 — PowerShell + C2 | 1,5 | T1059.001 + tactic : 0,5 · justification (-enc, -w hidden, parent Word) : 0,5 · T1071 C2 via Sysmon 3 : 0,5 |
| B4 — RDP compte sensible | 1 | T1021.001 + tactic : 0,5 · justification (LogonType 10, -adm, hors jump host, heure) : 0,5 |

Technique juste sans sous-technique (T1003 au lieu de T1003.001) : moitié des points de la ligne « technique ». Bon numéro avec un mauvais nom (ou l'inverse) : moitié des points.

## Partie C — Conception (5 points)

| Élément | Points | Exigence |
|---|---|---|
| C1 Hypothèse + technique | 1 | Hypothèse testable en une phrase (0,5) ; T1110 / Credential Access (0,5) |
| C2 Logs | 1 | 4625 + 4624 et champs utiles (0,5) ; prérequis audit / auditpol / remontée SIEM (0,5) |
| C3 Brouillon Sigma | 1,5 | Regroupement par IP (0,5) ; seuil + fenêtre explicites (0,5) ; ordre échecs puis succès (0,5) |
| C4 Faux positifs | 1 | Deux FP réalistes (0,5) ; traitement précis et documenté, sans angle mort (0,5) |
| C5 Test | 0,5 | Simulation en lab + vérification du cas normal (et sigma check / convert) |

## Partie D — Triage (4 points)

| Élément | Points |
|---|---|
| D1 Décision ESCALATE | 1 (CONSULT ou NOTHING : 0) |
| D2 Faits et enchaînement | 1 |
| D2 Contexte qui écarte le faux positif | 1 |
| D2 Techniques ATT&CK (au moins T1110 et T1003.001) | 0,5 |
| D2 Action suivante concrète | 0,5 |

NOTHING en D1 : 0 sur toute la partie D (alerte critique classée sans suite). Justification hors format (plus de 8 lignes de prose vide, faits et hypothèses mélangés) : jusqu'à −1 sur D2.

## Mentions

| Note | Mention | Lecture |
|---|---|---|
| ≥ 16 | Très bien | Vocabulaire, mapping et méthode maîtrisés ; triage professionnel |
| 14 – 15,9 | Bien | Acquis solides ; justifications ou conception à affiner |
| 12 – 13,9 | Assez bien | Bases acquises ; mapping ou règle encore fragiles |
| 10 – 11,9 | Passable | Seuil atteint ; revoir V9 à V13 et les exercices 2 et 3 |
| < 10 | Non acquis | Retravailler le poly ch. 1 à 5, les quiz V1 à V14 et les exercices 2 et 3 |
