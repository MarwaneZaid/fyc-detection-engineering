# Examen final — Detection Engineering pour un SOC

**Durée :** 2 h  
**Documents :** poly + ATT&CK (offline OK)  
**Issue :** #27

## Partie A — Questions courtes (8 points)

1. Pourquoi un SOC n’est-il pas un logiciel ? (2)
2. Différence technique vs procédure ATT&CK ? (2)
3. À quoi sert la Pyramid of Pain pour prioriser une détection ? (2)
4. Donne les 3 décisions de triage Tier 1. (2)

## Partie B — Cas (8 points)

On te donne une timeline : 25× 4625 (même IP) en 8 min, puis 4624 type 3, puis création process `mimikatz.exe` (Sysmon 1) et ProcessAccess LSASS.

1. Quelles techniques ATT&CK candidates ? (3)
2. Quelle règle existante du cours fire en premier ? (2)
3. Décision triage + 5 lignes de justification. (3)

## Partie C — Production (4 points)

Écris en 15–20 lignes une amélioration de détection (tuning ou nouvelle hypothèse) issue de ce cas, au format : hypothèse / logs / FP / test.
