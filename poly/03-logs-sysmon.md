# Chapitre 3 — Logs Windows et Sysmon

## Objectif

Identifier les sources utiles pour détecter sur un parc Windows, et expliquer pourquoi Sysmon complète le journal de sécurité.

## 3.1 Sources essentielles

| Source | Intérêt détection |
|---|---|
| Security (4624/4625…) | Auth succès / échec |
| Sysmon | Process, réseau, accès fichiers/registre |
| PowerShell / Script Block | Contenu des scripts |
| Pare-feu / DNS | Beaconing, exfil, C2 |
| Identité (Entra / AD) | MFA skip, anomalies compte |

Sans **centralisation**, pas de corrélation SIEM. Sans **qualité** (horloge, champs parsés), pas de règle fiable.

## 3.2 Events Windows clés (cours)

- **4625** — échec de logon (bruteforce / spray).
- **4624** — succès de logon (souvent après rafale d’échecs).
- **4688** — création de process (si audit activé ; sinon Sysmon 1).

## 3.3 Sysmon (aperçu)

Sysmon (Sysinternals) enrichit la télémétrie process / réseau / fichiers. Configuration XML critique : trop verbeux = coût et bruit ; trop pauvre = trous de détection.

Pour le lab : config minimale orientée process create + network connect + access LSASS (Event ID Sysmon pertinents selon config).

## 3.4 Checklist collecte

1. Sources listées et justifiées par cas d’usage.
2. Horloge NTP OK.
3. Parse / ECS ou équivalent validé sur 10 events réels.
4. Rétention adaptée au triage (pas seulement au stockage).

## Liens

- Vidéos : V5 (Logs Windows), V6 (Sysmon).
- Lab : `docker/` + exercice 1.
