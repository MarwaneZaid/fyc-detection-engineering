# Exemple — triage.md (ne pas rendre tel quel)

Alerte 1: CONSULT — jump host 10.0.0.10 allowlisté + svc_backup + créneau astreinte ; volume 40× à confirmer vs baseline avant NOTHING. T1110 si hors astreinte.

Alerte 2: ESCALATE — LSASS touché par powershell.exe en session user hors allowlist → T1003.

Alerte 3: ESCALATE — RDP type 10 vers finance-adm depuis IP inconnue → T1021.001.
