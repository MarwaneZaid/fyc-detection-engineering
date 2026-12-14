# Introduction et objectifs

## Contexte

Les centres d’opérations de sécurité (**SOC**) reçoivent chaque jour un volume d’alertes que les équipes peinent à traiter. Une part importante de ce volume est du **bruit** : faux positifs, règles trop larges, sources mal normalisées. Le signal utile — l’activité réellement malveillante ou à risque — se noie.

Ce cours ne vise pas à installer un outil magique. Il vise à enseigner une **méthode** : le **Detection Engineering**. L’idée est simple : avant d’écrire une règle, on pose une hypothèse sur un comportement d’attaquant, on identifie les logs nécessaires, on teste, on traite les faux positifs, puis on industrialise le triage.

## Problématique

> Comment concevoir, tester et industrialiser des détections utiles pour un SOC, de façon reproductible, plutôt que d’empiler des règles non maîtrisées ?

## Public et prérequis

- Niveau bac+3 / +4 (ESGI FYC).
- Bases réseaux et systèmes Windows.
- Familiarité minimale avec Git et la ligne de commande.
- Aucune expertise SIEM préalable exigée.

## Objectifs pédagogiques

À la fin du cours, l’étudiant doit pouvoir :

1. Expliquer le rôle d’un SOC, d’un SIEM et d’une alerte dans la chaîne de détection.
2. Relier une alerte à une tactic et à une technique **MITRE ATT&CK**, et distinguer technique, procedure et TTP.
3. Appliquer une méthode Detection Engineering en 8 étapes.
4. Écrire et versionner une règle (Sigma / équivalent SIEM) sur un cas Windows.
5. Effectuer un triage Tier 1 justifié (nothing / consult / escalate).
6. Proposer un réglage (tuning) face à des faux positifs.

## Périmètre

**Inclus**

- Concepts SOC / SIEM / alerte / ATT&CK.
- Logs Windows et Sysmon (essentiel).
- Trois cas : brute force (4625), accès LSASS, RDP à risque.
- Lab Docker reproductible (Wazuh), règles Sigma versionnées, exercices, examen.

**Hors périmètre (volontaire)**

- Threat hunting avancé, SOAR complet, forensics mémoire approfondie.
- Couverture exhaustive de toutes les techniques ATT&CK.

## Structure du poly

Le poly suit le même fil que les vidéos : du problème métier (trop d’alertes) jusqu’au loop d’amélioration (investigate → respond → improve). Chaque chapitre renvoie vers une ou plusieurs vidéos et, le cas échéant, vers un exercice ou une règle du dépôt. Chaque terme technique est défini à sa première occurrence ; le glossaire les regroupe.

## Contribution du groupe

Ce document est produit collectivement. Les décisions de séance (choix SIEM, nombre de vidéos, rôles) sont tracées dans `decisions/` et dans les issues GitHub du dépôt. L’état d’avancement hebdomadaire est dans `etat/`.

## Suite immédiate

- Chapitre 1 : SOC et SIEM.
- Vidéo V1 : Qu’est-ce qu’un SOC ?
- Décision SIEM : Wazuh retenu pour le lab (Elastic cité comme alternative marché) — voir `decisions/2026-wazuh-vs-elastic.md`.
- Glossaire des termes du cours : `glossaire.md`.
