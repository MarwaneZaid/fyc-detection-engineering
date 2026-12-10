# Chapitre 4 — Méthode Detection Engineering et règles

## Objectif

Appliquer une méthode en 8 étapes et produire une règle testable, versionnée.

## 4.1 Méthode (8 étapes)

1. Choisir une **technique** ATT&CK.
2. Formuler une **hypothèse** de comportement.
3. Identifier les **logs** nécessaires.
4. Écrire la **règle** (logique claire, seuils explicites).
5. **Simuler** l’attaque (lab / atomic).
6. **Vérifier** que la détection fire.
7. Traiter les **faux positifs**.
8. Industrialiser : **SOP** de triage + owners.

## 4.2 Une règle = une hypothèse testable

Exemple : « Des échecs 4625 en rafale depuis une même source, suivis d’un 4624, indiquent un candidat brute force. »

La règle doit être :

- lisible (pourquoi elle existe) ;
- versionnée (Git) ;
- liée à une technique ;
- documentée (FP connus, tests).

## 4.3 Sigma (choix pédagogique)

**Sigma** décrit des règles SIEM de façon agnostique. Avantage cours : une règle, plusieurs backends possibles. Les fichiers du dépôt sont dans `rules/`.

## 4.4 Qualité minimale d’une PR de règle

- Titre + ATT&CK ID.
- Description + faux positifs attendus.
- Exemple de log / test.
- Niveau de sévérité justifié.

## Liens

- Vidéos : V7 (méthode), V8 (écrire une règle).
- Exercice 2 : règle versionnée.
