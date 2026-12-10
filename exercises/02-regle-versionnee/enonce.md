# Exercice 2 — Règle versionnée

**Durée indicative :** 60–90 min  
**Issue :** [#25](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/25)  
**Prérequis :** Exercice 1 (lab up) + lecture `rules/README.md`

## Objectif

Modifier ou créer une règle Sigma, expliquer l’hypothèse, lister les faux positifs, proposer un test lab.

## Consignes

1. Partir de `rules/win_bruteforce_4625.yml` **ou** proposer une variante dans `rules/` (nouveau fichier `fyc-*.yml`).
2. Documenter dans la PR (section obligatoire) :
   - **Hypothèse** (1–3 phrases)
   - **ATT&CK** (technique + tactic)
   - **Faux positifs** (au moins 2)
   - **Test plan** lab (comment rejouer / valider)
3. Ne pas casser le YAML (indentation, champs `detection` / `condition`).
4. Branche : `prenom/ex2-rule`.

## Livrable

- Diff règle + section « Test plan » dans la PR.

## Critères

| Critère | Points |
|---|---|
| Hypothèse claire | 3 |
| Qualité règle (champs, ATT&CK, niveau) | 4 |
| FP + test plan | 3 |

## Pistes acceptables

- Filtrer `LogonType` (exclure type 5 service si bruit).
- Ajuster le seuil / timeframe et justifier.
- Ajouter un filtre d’IP jump host connus.
