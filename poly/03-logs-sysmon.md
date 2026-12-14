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

Un **log** est une ligne de journal : un événement horodaté. Chaque événement Windows porte un numéro, l’**Event ID**.

| Event ID | Journal | Sens |
|---|---|---|
| **4625** | Security | Échec de logon (brute force / spray) |
| **4624** | Security | Succès de logon (souvent après une rafale d’échecs) |
| **4688** | Security | Création de process (**non activé par défaut** ; sinon Sysmon 1) |
| **4732** | Security | Ajout d’un membre à un groupe local |
| **7045** | **System** (pas Security) | Installation d’un service |

Champs importants de 4624 / 4625 : `TargetUserName` (compte visé), `IpAddress` (source), `LogonType`, et pour 4625 `Status` / `SubStatus` (motif de l’échec, par exemple `0xC000006A` = mot de passe incorrect pour un compte existant, `0xC0000064` = compte inexistant).

### LogonType : comment la session a été ouverte

| LogonType | Nom | Exemple |
|---|---|---|
| 2 | Interactive | Clavier de la machine |
| 3 | Network | Accès à un partage réseau |
| 5 | Service | Un service qui démarre |
| 7 | Unlock | Déverrouillage de session |
| 10 | RemoteInteractive | Bureau à distance (RDP) |

Les **audits** (stratégie de sécurité) décident quels événements Windows écrit. Vérifier avec `auditpol /get /category:*` avant d’écrire une règle : un événement non audité n’existe pas pour le SIEM.

## 3.3 Sysmon (aperçu)

Sysmon (Sysinternals) enrichit la télémétrie process / réseau / fichiers. Configuration XML critique : trop verbeux = coût et bruit ; trop pauvre = trous de détection.

Les Event ID Sysmon (différents de ceux de Windows) utiles au cours :

| Sysmon ID | Sens | Cas du cours |
|---|---|---|
| **1** | Création de processus (avec ligne de commande) | Outils d’attaque lancés |
| **3** | Connexion réseau initiée par un processus | C2 |
| **10** | Accès d’un processus à un autre (ProcessAccess) | Cas B : accès à `lsass.exe` |

Pour le lab : config minimale orientée process create + network connect + accès à LSASS. Sans la section `ProcessAccess` sur `lsass.exe` dans la config, l’ID 10 n’est jamais écrit et la règle du cas B ne voit rien. Les événements arrivent dans le journal `Microsoft-Windows-Sysmon/Operational` ; l’agent Wazuh doit être configuré pour le lire.

## 3.4 Checklist collecte

1. Sources listées et justifiées par cas d’usage.
2. Horloge NTP OK.
3. Parse / ECS ou équivalent validé sur 10 events réels.
4. Rétention adaptée au triage (pas seulement au stockage).

## Liens

- Vidéos : V5 (Logs Windows), V6 (Sysmon).
- Lab : `docker/` + exercice 1.
