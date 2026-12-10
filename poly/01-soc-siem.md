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

## 1.4 Lien avec le Detection Engineering

Le Detection Engineering alimente le SIEM avec des règles testées. Le RETEX du SOC (faux positifs, misses) nourrit le prochain cycle de règles. C’est une boucle, pas un projet one-shot.

## À retenir

- SOC = organisation (people / process / tech).
- Alerte = signal d’une règle, pas la vérité.
- SIEM = pipeline logs → corrélation → alerte.
- Sans méthode, plus d’outils = plus de bruit.

## Liens

- Vidéos : V0 (intro), V1 (SOC), V2 (SIEM).
- Décision outil : `decisions/2026-wazuh-vs-elastic.md`.
