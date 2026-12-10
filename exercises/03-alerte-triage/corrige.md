# Corrigé — Exercice 3

## Décisions de référence

1. **NOTHING** ou **CONSULT** — jump host connu + compte service + astreinte documentée : bruit attendu si baseline OK. **CONSULT** si l’astreinte n’est pas trouvée dans le runbook ou si le volume sort de la baseline.
2. **ESCALATE** — accès LSASS via PowerShell utilisateur hors allowlist = signal fort (**T1003**).
3. **ESCALATE** (ou **CONSULT** si enrichissement IP / owner en cours sous 15 min) — compte sensible + IP hors jump hosts (**T1021.001**).

## Exemple de `triage.md` acceptable

```
Alerte 1: CONSULT — jump host allowlisté et compte service, mais volume 40× hors baseline habituelle ; vérifier ticket astreinte avant NOTHING. ATT&CK T1110 possible si astreinte absente.
Alerte 2: ESCALATE — ProcessAccess LSASS par powershell.exe session user, hors allowlist = credential dumping probable (T1003).
Alerte 3: ESCALATE — RDP type 10 vers finance-adm depuis IP non listée ; mouvement latéral / accès admin à risque (T1021.001).
```

## Rappel

L’important : la **justification écrite**, pas le mot magique. Deux étudiants peuvent diverger sur alerte 1 (NOTHING vs CONSULT) si le raisonnement tient.
