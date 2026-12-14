# Retour mentor — vidéos (écouter)

**Date notée :** 2026-12-14  
**Source :** feedback oral / écrit mentor après visionnage

## Points remontés

1. **Voix (TTS)** — mauvaise prononciation de certains termes ; difficile à suivre, surtout pour quelqu’un qui n’a jamais entendu les notions.
2. **Slide MITRE ATT&CK (~1m05)**  
   - VO dit « catalogue de techniques » alors que l’image montre des **tactics**.  
   - Le terme **tactic** n’est pas expliqué.  
   - **C2 (Command and Control)** et **Exfiltration** sont dans le **même bloc** alors que ce sont **deux tactics distinctes**.
3. **TTP** — défini juste après (Tactic, Technique, Procedure) **sans avoir expliqué** ces notions avant.
4. **SOC mature** — il faut surtout expliquer qu’une part du **workflow est automatisée** : triage des faux positifs, qualification de l’alerte, une partie de l’investigation.

## Actions

| Point | Action |
|---|---|
| Prononciation | Enrichir `speak_lexicon.py` (C2, TTP en clair, etc.) + VO plus simple |
| Slide ATT&CK | Séparer C2 ≠ Exfiltration ; VO = tactics d’abord |
| TTP | Expliquer tactic → technique → procedure **avant** l’acronyme TTP |
| SOC mature | VO + board : automatisation triage FP / qualification / bout d’investigation |

Fichiers touchés : `ChalkDrawings.tsx`, `course_catalog.py` (V0/V1/V3), `videos/V0/script.md`, `videos/V1/script.md` (déjà OK sur mature), lexicon.
