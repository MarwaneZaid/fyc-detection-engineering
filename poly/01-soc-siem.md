# Chapitre 1 — SOC et SIEM

## Objectif

Définir le SOC comme organisation, le SIEM comme plateforme de corrélation, et l’alerte comme produit d’une règle — pas comme vérité absolue.

## 1.1 SOC — Security Operations Center

Un **SOC** n’est pas un logiciel. C’est une **organisation** qui combine :

| Pilier | Contenu |
|---|---|
| People | Analystes Tier 1/2/3, detection engineers, IR |
| Process | Triage, escalation, playbooks, RETEX |
| Tech | Collecte, SIEM, EDR, ticketing, enrichissement |

Mission : surveiller, détecter, investiguer, contenir, améliorer.

### Tiers (modèle classique)

- **Tier 1** — triage rapide, enrichissement minimal, décision nothing / consult / escalate.
- **Tier 2** — investigation approfondie, corrélation multi-sources.
- **Tier 3 / IR** — incident response, containment, forensics ciblée.

Piège fréquent : croire qu’acheter un SIEM « crée » un SOC. Sans process et sans gens formés, l’outil augmente seulement le bruit.

## 1.2 Alerte

Une **alerte** est un signal produit quand une règle estime qu’un comportement mérite attention. Cycle de vie typique :

```
Événement (log) → Règle → Alerte → Triage → Action
```

L’alerte n’est ni une preuve ni une condamnation. C’est une **hypothèse opérationnelle** à valider.

## 1.3 SIEM

Un **SIEM** (Security Information and Event Management) :

1. Collecte les logs.
2. Les parse / normalise.
3. Les enrichit (asset, identité, threat intel).
4. Applique des règles (et parfois du ML).
5. Route les alertes vers le SOC.

Dans ce cours, le SIEM est le **support** de la détection. L’objet pédagogique principal reste la **conception de la détection**.

### Déploiement : cloud et on-premise

En entreprise, le choix du mode d’hébergement **dépend du besoin du client** (contraintes légales, budget, maturité, intégration existante) :

| Mode | Idée | Tendance marché |
|---|---|---|
| **Cloud / SaaS** | SIEM ou SOC managé chez un fournisseur (ou SIEM cloud du client) | **Majoritaire** aujourd’hui chez beaucoup de clients |
| **On-premise** | Stack installée dans le datacenter / le réseau du client | Toujours présent, **moins la tendance** |

Point mentor (séance) : beaucoup de clients ont leur solution **en mode cloud** ; d’autres restent **on-premise**, mais c’est moins la dynamique dominante. Les idées du Detection Engineering (hypothèse, logs, règle, test, FP, triage) restent les **mêmes** dans les deux cas — seul le support technique change.

Pour le **lab FYC**, on utilise une stack **locale Docker** (**Wazuh**, retenu — décision #28) : pédagogique et reproductible. Ce n’est pas une affirmation que « tout le monde est on-prem » ; c’est un moyen d’apprendre sans dépendre d’un tenant cloud payant.

### EDR, XDR, SOAR : à ne pas confondre avec le SIEM

| Sigle | Rôle | Ce qu'il voit / fait |
|---|---|---|
| **SIEM** | Centralise les logs, corrèle, alerte | Vue large ; ne bloque rien |
| **EDR** (Endpoint Detection and Response) | Agent installé sur chaque poste ou serveur | Vue détaillée d'une machine ; peut agir (isoler la machine) |
| **XDR** | EDR étendu à d'autres sources (mails, identités, réseau, cloud) | Vue d'ensemble de l'attaque |
| **SOAR** | Automatise la réponse avec des **playbooks** (suites d'étapes écrites à l'avance) | Bloquer une IP, désactiver un compte, ouvrir un ticket |

## 1.4 Lien avec le Detection Engineering

Le Detection Engineering alimente le SIEM avec des règles testées. Le RETEX du SOC (faux positifs, misses) nourrit le prochain cycle de règles. C’est une boucle, pas un projet one-shot.

### SOC mature : une partie du workflow est automatisée

Dans un SOC mature, l'analyste ne fait pas tout à la main. Une partie du workflow est automatisée : le **tri des faux positifs** connus, la **qualification de l'alerte** (est-elle sérieuse ?) et une partie de l'**investigation** (collecter le contexte autour d'un compte ou d'une adresse IP). L'analyste garde les décisions difficiles. C'est le rôle typique d'un SOAR, mais l'idée vaut même avec de simples scripts.

## À retenir

- SOC = organisation (people / process / tech).
- Alerte = signal d’une règle, pas la vérité.
- SIEM = pipeline logs → corrélation → alerte ; il ne bloque rien.
- SOC mature = une partie du triage, de la qualification et de l'investigation est automatisée.
- Sans méthode, plus d’outils = plus de bruit.

## Liens

- Vidéos : V0 (intro), V1 (SOC), V2 (SIEM).
- Décision outil : `decisions/2026-wazuh-vs-elastic.md`.
