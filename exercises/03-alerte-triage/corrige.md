# Corrigé — Mission 3

## Décisions de référence

| Alerte | Décision typique | Pourquoi |
|---|---|---|
| 1 | **NOTHING** ou **CONSULT** | Jump host + service + astreinte : bruit attendu si baseline OK. CONSULT si astreinte introuvable ou volume hors baseline |
| 2 | **ESCALATE** | LSASS via PowerShell user hors allowlist → credential dumping probable (**T1003.001**, LSASS Memory) |
| 3 | **ESCALATE** (ou CONSULT si l'enrichissement de l'IP se fait en moins de 15 minutes) | Compte `-adm` + IP hors jump → latéral / accès admin (**T1021.001**) |

## Checkpoints

1. Astreinte absente du runbook, volume hors baseline, ou jump host pas vraiment allowlisté.  
2. T1003 (OS Credential Dumping), sous-technique T1003.001 (LSASS Memory), tactic Credential Access.  
3. Signal fort / compte sensible / pas d’explication rapide → ESCALATE ; doute enrichissable vite → CONSULT.

## Débrief attendu

- Ambiguïté souvent sur alerte 1.  
- Automatisation mature : enrichissement jump host / compte service, score FP, collecte contexte IP/user avant l’humain.

## Rappel

Deux étudiants peuvent diverger sur alerte 1 (NOTHING vs CONSULT) si le raisonnement tient. L’important : **faits + contexte + suite**.
