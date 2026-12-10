# Chapitre 5 — Trois cas Windows

Même grille Detection Engineering × 3 comportements.

## Cas A — Brute force / password spray (4625)

- **Technique** : T1110 (Brute Force).
- **Hypothèse** : rafale d’échecs de logon puis éventuel succès.
- **Logs** : Security 4625 / 4624.
- **Règle** : `rules/win_bruteforce_4625.yml`.
- **FP** : scans légitimes, comptes de service mal configurés, MFA noise.

## Cas B — Accès mémoire LSASS (vol de credentials)

- **Technique** : T1003 (OS Credential Dumping).
- **Hypothèse** : process non autorisé ouvre LSASS en lecture mémoire.
- **Logs** : Sysmon (ProcessAccess) / EDR équivalent.
- **Règle** : `rules/win_lsass_access.yml`.
- **FP** : outils d’admin légitimes, antivirus, dump support.

## Cas C — RDP vers compte sensible

- **Technique** : T1021.001 (Remote Desktop).
- **Hypothèse** : session RDP vers un compte à privilèges hors baseline.
- **Logs** : 4624 type 10 / logs passerelle / identity.
- **Règle** : `rules/win_rdp_sensitive.yml`.
- **FP** : admin jump hosts, astreintes, BAU mal documenté.

## Synthèse

| Cas | Event / signal | ATT&CK | Décision triage typique |
|---|---|---|---|
| A | 4625 rafale | T1110 | escalate si succès + source anormale |
| B | accès LSASS | T1003 | escalate sauf allowlist outillage |
| C | RDP sensible | T1021.001 | consult / escalate selon compte + heure |

## Liens

- Vidéos : V9, V10, V11.
- Exercice 3 : alerte et triage.
