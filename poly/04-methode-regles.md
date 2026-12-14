# Chapitre 4 — Méthode Detection Engineering et règles

## Objectif

Appliquer une méthode en 8 étapes et produire une règle testable, versionnée.

## 4.1 Méthode (8 étapes)

1. Choisir une **technique** ATT&CK.
2. Formuler une **hypothèse** de comportement.
3. Identifier les **logs** nécessaires.
4. Écrire la **règle** (logique claire, seuils explicites).
5. **Simuler** l’attaque, **uniquement dans le lab** (par exemple avec des tests Atomic Red Team, une bibliothèque de petits scénarios d’attaque).
6. **Vérifier** que la détection fire.
7. Traiter les **faux positifs**.
8. Industrialiser : **SOP** (Standard Operating Procedure, procédure opérationnelle standard) de triage + responsables.

## 4.2 Une règle = une hypothèse testable

Exemple : « Des échecs 4625 en rafale depuis une même source, suivis d’un 4624, indiquent un candidat brute force. »

La règle doit être :

- lisible (pourquoi elle existe) ;
- versionnée (Git) ;
- liée à une technique ;
- documentée (FP connus, tests).

## 4.3 Sigma (choix pédagogique)

**Sigma** décrit des règles de détection en YAML, de façon indépendante du SIEM. Avantage cours : une règle, plusieurs *backends* (outils de conversion vers le langage d’un SIEM). Les fichiers du dépôt sont dans `rules/`.

Une règle Sigma valide a notamment : un `id` au format UUID, des tags ATT&CK avec tirets (`attack.credential-access`, `attack.t1110`), un `logsource`, un bloc `detection` avec une `condition`, des faux positifs et un niveau. Un seuil (« au moins 10 échecs en 5 minutes ») s’écrit avec une règle de **corrélation** (`type: event_count`, `timespan`, `condition: gte`). On valide avec `sigma check` et on convertit avec `sigma convert` (voir `rules/README.md`).

Dans le lab Wazuh, on convertit vers une requête OpenSearch (la base de l’*indexer* de Wazuh) ; Wazuh exécute aussi ses propres règles en XML (vidéo V12). Les deux notations expriment la même idée de détection.

## 4.4 Qualité minimale d’une PR de règle

- Titre + ATT&CK ID.
- Description + faux positifs attendus.
- Exemple de log / test.
- Niveau de sévérité justifié.

## Liens

- Vidéos : V7 (méthode), V8 (écrire une règle).
- Exercice 2 : règle versionnée.
