# Chapitre 5 — Trois cas Windows

Même grille Detection Engineering × 3 comportements.

## Cas A — Brute force / password spray (4625)

- **Tactic** : Credential Access. **Technique** : T1110 (Brute Force ; T1110.001 = password guessing, T1110.003 = password spraying).
- **Hypothèse** : une rafale d’échecs de logon depuis une même IP (au moins 10 en 5 minutes), suivie éventuellement d’un succès, est un candidat brute force ou spray.
- **Logs** : Security 4625 (échecs), 4624 (succès).
- **Règle** : `rules/win_bruteforce_4625.yml` (règle de base + corrélation). Le « puis succès » est un critère de triage, pas de la règle.
- **FP** : scans légitimes, comptes de service mal configurés, plusieurs utilisateurs derrière une même IP (NAT).

## Cas B — Accès mémoire LSASS (vol de credentials)

- **LSASS** (Local Security Authority Subsystem Service, `lsass.exe`) garde en mémoire des secrets d’authentification des sessions ouvertes.
- **Tactic** : Credential Access. **Technique** : T1003 (OS Credential Dumping), sous-technique **T1003.001** (LSASS Memory).
- **Hypothèse** : un process non autorisé ouvre LSASS avec des droits de lecture mémoire (champ `GrantedAccess`).
- **Logs** : Sysmon Event ID 10 (ProcessAccess), à activer dans la config Sysmon ; ou EDR équivalent.
- **Règle** : `rules/win_lsass_access.yml`.
- **FP** : outils d’admin légitimes, antivirus, dump support.

## Cas C — RDP vers compte sensible

- **Tactic** : Lateral Movement. **Technique** : T1021.001 (Remote Services : Remote Desktop Protocol).
- **Hypothèse** : session RDP vers un compte à privilèges depuis une source qui n’est pas un jump host (bastion) connu. L’horaire inhabituel est vérifié au triage.
- **Logs** : 4624 avec LogonType 10 / logs passerelle / identity. Avec NLA, les *échecs* RDP apparaissent souvent en LogonType 3.
- **Règle** : `rules/win_rdp_sensitive.yml`.
- **FP** : admin jump hosts, astreintes, BAU mal documenté.

## Synthèse

| Cas | Event / signal | ATT&CK | Décision triage typique |
|---|---|---|---|
| A | 4625 rafale | T1110 | escalate si succès + source anormale |
| B | accès LSASS | T1003.001 | escalate sauf allowlist outillage |
| C | RDP sensible | T1021.001 | consult / escalate selon compte + heure |

## Liens

- Vidéos : V9, V10, V11.
- Exercice 3 : alerte et triage.
