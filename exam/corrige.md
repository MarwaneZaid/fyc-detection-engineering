# Corrigé détaillé — Examen final (75 min, /20)

Le barème question par question est dans `bareme.md`. Les références renvoient aux vidéos (V1–V14), au poly et aux règles de `rules/`.

---

## Partie A — QCM (6 points)

| Q | Réponse | Explication courte | Source |
|---|---|---|---|
| A1 | **b** | Un SOC est une organisation (gens, processus, technique), pas un logiciel. | V1 |
| A2 | **b** | Tier 1 trie, Tier 2 enquête et confirme, Tier 3 traite les cas difficiles et améliore les règles. | V1 |
| A3 | **a, b, c** | Collecter, parser, corréler, alerter. Un SIEM ne bloque rien : il donne de la visibilité. | V1, V2 |
| A4 | **c** | L'EDR est un agent par machine ; il voit la machine en détail et peut agir (isoler). | V1 |
| A5 | **a** | Le SOAR automatise la réponse avec des playbooks. | V1 |
| A6 | **c** | Collecter → parser → enrichir → corréler → alerter. | V2 |
| A7 | **b** | Tactic = le pourquoi ; technique = le comment ; procedure = le détail concret. | V1, V3 |
| A8 | **d** | La machine pilotée à distance = Command and Control (TA0011). L'exfiltration (TA0010), c'est faire sortir des données : tactic différente. | V3 |
| A9 | **a** | Password spraying = un mot de passe courant, beaucoup de comptes (T1110.003, sous-technique de T1110). | V9 |
| A10 | **d** | Les TTP sont en haut : changer de comportement coûte très cher à l'attaquant. Les hash sont en bas. | V4 |
| A11 | **c** | Installation : l'attaquant s'installe de façon durable (service, tâche planifiée, clé de registre). | V4 |
| A12 | **b** | 4625 = échec ; 4624 = succès ; 4688 = création de processus ; 7045 = installation d'un service (journal System). | V5, V4 |
| A13 | **a** | LogonType 10 = RemoteInteractive (RDP) ; 3 = réseau ; 2 = interactif ; 5 = service. | V5, V11 |
| A14 | **a, b, c** | 4688 est un événement du journal Security (pas Sysmon), souvent désactivé par défaut ; la ligne de commande s'active par GPO. Vérifier avec `auditpol`. | V5 |
| A15 | **c** | Sysmon 10 = ProcessAccess. Sysmon 1 = création de processus, 3 = connexion réseau, 11 = création de fichier. | V6, V10 |
| A16 | **b** | Avec NLA, l'authentification se fait avant la session : les échecs RDP sortent souvent en LogonType 3. | V11 |
| A17 | **c** | Faux négatif : le plus dangereux, personne ne le voit. | V12 |
| A18 | **b** | Précision = VP / (VP + FP) = 10 / 50 = 20 %. | V12 |
| A19 | **a, b, c** | Sigma est converti vers le langage du SIEM (OpenSearch pour Wazuh) ; Windows ne l'exécute pas. | V8 |
| A20 | **c** | Exception précise et documentée ; on garde la couverture. a) crée un angle mort, b) est trop large, d) rend la règle aveugle. | V12, Wazuh 100101 |

Pour information : dans le lab, l'exception `svc_backup` (A20) est la règle Wazuh **100101** (niveau 0), qui prend la main sur la règle de seuil **100100** (10 échecs en 300 s, niveau 10). Voir V12 et `docker/README.md`.

---

## Partie B — Mapping (5 points)

### B1 (1 point) — Password spraying

- **Attendu :** T1110.003 **Brute Force : Password Spraying**, tactic **Credential Access** (TA0006).
- **Accepté :** T1110 Brute Force si la justification décrit bien le spray (un mot de passe, beaucoup de comptes).
- **Justification attendue :** une seule IpAddress (`10.0.8.23`), 38 comptes **différents**, **un essai par compte**, en moins de 3 minutes ; LogonType 3 (réseau). Le SubStatus 0xC000006A sur 37 comptes montre que ces comptes existent (mauvais mot de passe) : l'attaquant connaît la liste des comptes. Un brute force « classique » viserait au contraire un seul compte avec beaucoup de mots de passe.
- **À noter :** la règle de corrélation du cours sonne (≥ 10 échecs depuis la même IP en 5 min), car elle regroupe par IpAddress et non par compte. Une règle qui regrouperait par compte raterait ce spray : c'est un bon point bonus s'il est cité.
- **Refusé :** T1078 seul (il n'y a aucun succès dans l'extrait).

### B2 (1,5 point) — Dump de LSASS

- **Attendu :** T1003.001 **OS Credential Dumping : LSASS Memory**, tactic **Credential Access**.
- **Justification attendue :** Sysmon **10** (ProcessAccess), TargetImage = `lsass.exe` ; GrantedAccess **0x1fffff** = tous les droits, valeur typique des outils de dump (liste de la règle `win_lsass_access.yml`) ; SourceImage = ProcDump (outil d'administration Sysinternals détourné, cité en V10) lancé depuis **Downloads** par un **utilisateur standard**, sans ticket : ce n'est pas l'antivirus de la liste `filter_main` ni une maintenance documentée.
- **Accepté en plus :** mentionner que c'est un outil légitime détourné (« living off the land »).
- **Refusé :** T1003 sans parler de LSASS = demi-point sur la technique.

### B3 (1,5 point) — PowerShell encodé lancé par Word, puis connexion sortante

- **Attendu (technique principale) :** T1059.001 **Command and Scripting Interpreter : PowerShell**, tactic **Execution**.
- **Attendu (second mapping, cité en V3) :** la connexion Sysmon 3 de PowerShell vers `203.0.113.45:443` → T1071 **Application Layer Protocol** (T1071.001 Web Protocols accepté), tactic **Command and Control**.
- **Justification attendue :** Sysmon **1** ; `-enc` = commande encodée en Base64 (cachée), `-w hidden` = fenêtre cachée, `-nop` = sans profil ; **parent `WINWORD.EXE`** : Word n'a aucune raison légitime de lancer PowerShell. Puis Sysmon **3** : le même PowerShell ouvre une connexion sortante en 443 vers une IP externe.
- **Accepté en bonus d'analyse :** hypothèse d'un document piégé reçu par e-mail → T1566.001 Phishing : Spearphishing Attachment (Initial Access) ; décodage du Base64 (UTF-16LE), qui commence par `IEX (New-Object Ne…` : téléchargement et exécution d'un script.
- **Barème interne :** 1 point pour T1059.001 + justification ; 0,5 point pour le mapping C2 (T1071).

### B4 (1 point) — RDP vers un compte sensible

- **Attendu :** T1021.001 **Remote Services : Remote Desktop Protocol**, tactic **Lateral Movement**.
- **Accepté en plus :** T1078 Valid Accounts (le compte a réussi à se connecter avec un mot de passe valide, peut-être volé).
- **Justification attendue :** 4624 = succès ; **LogonType 10** = RDP ; compte **sensible** (suffixe `-adm`) ; IpAddress `10.0.5.77` **hors** des jump hosts connus ; poste source `PC-STAGIAIRE-12` ; **02:47** du matin. C'est exactement le cas de la règle `win_rdp_sensitive.yml` ; l'heure se vérifie au triage, pas dans la règle Sigma.

---

## Partie C — Conception (5 points)

### Réponse modèle

**1. Hypothèse et technique (1 pt)**  
« Si une même adresse IP enchaîne au moins 10 échecs de connexion (4625) en 5 minutes, puis obtient une connexion réussie (4624) dans les minutes qui suivent, alors un mot de passe a probablement été deviné. »  
Technique : **T1110 Brute Force** (Credential Access). Le succès relève aussi de **T1078 Valid Accounts** (accepté).

**2. Logs (1 pt)**
- Security **4625** (échec) et **4624** (succès).
- Champs : `IpAddress`, `TargetUserName`, `LogonType` (3 réseau, 10 RDP), `SubStatus` (motif de l'échec), `WorkstationName`, heure.
- Prérequis : l'audit des ouvertures de session (succès **et** échecs) doit être actif, vérifié avec `auditpol` ; les logs doivent remonter au SIEM (agent Wazuh).

**3. Brouillon Sigma (1,5 pt)** — exemple accepté :

```yaml
title: Successful Logon After Brute Force From Same Source
id: a6c4b2e1-7f3a-4d9c-8b1e-3c5d7e9f1a2b
status: experimental
description: >
  Au moins 10 échecs 4625 depuis la même IP en 5 minutes, puis un 4624 réussi
  depuis cette IP : brute force probablement réussi.
tags:
  - attack.credential-access
  - attack.t1110
  - attack.t1078
correlation:
  type: temporal_ordered
  rules:
    - fyc_win_many_failed_logons   # corrélation event_count : 4625 >= 10 / IP / 5 min
    - fyc_win_success_logon        # règle de base : 4624, LogonType 3 ou 10
  group-by:
    - IpAddress
  timespan: 10m
falsepositives:
  - Utilisateur qui retrouve son mot de passe après plusieurs essais
  - Compte de service au mot de passe expiré puis corrigé
level: critical
```

Avec la règle de base :

```yaml
title: Windows Successful Network Or RDP Logon
name: fyc_win_success_logon
id: b7d5c3f2-8a4b-4e0d-9c2f-4d6e8f0a2b3c
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4624
    LogonType:
      - 3
      - 10
  condition: selection
level: informational
```

La première corrélation (`fyc_win_many_failed_logons`) reprend celle de `rules/win_bruteforce_4625.yml`, à laquelle on ajoute un champ `name` pour pouvoir l'enchaîner.

**Variantes acceptées (note pleine si la logique est juste) :**
- Une corrélation décrite en pseudo-code clair : « grouper par IpAddress ; échecs ≥ 10 dans 5 min ; puis un succès de la même IP dans les 10 min ».
- Une règle Wazuh composée (fréquence sur les échecs, puis règle sur le succès qui dépend de la première) ; les numéros exacts des règles Wazuh ne sont pas exigés.
- Un regroupement par `IpAddress` **et** `TargetUserName` (attention : il rate le password spray ; il faut le dire).

**Points attendus dans la notation :** regroupement par IP source (0,5) ; seuil et fenêtre explicites (0,5) ; ordre « échecs puis succès » (0,5).

**4. Faux positifs (1 pt)** — au moins deux, avec un traitement précis :
- Utilisateur qui se trompe plusieurs fois puis tape le bon mot de passe → le seuil (10 en 5 min) en filtre l'essentiel ; vérifier la baseline.
- Compte de service (ex. `svc_backup`) avec un mot de passe expiré, corrigé ensuite → exception **précise** (compte + machine), documentée : qui, pourquoi, jusqu'à quand.
- Poste derrière un NAT, ou scanner de vulnérabilités → allowlist de l'IP du scanner, pas de tout le réseau.
- Interdit : désactiver la règle ou exclure un sous-réseau entier (angle mort).

**5. Test (0,5 pt)**
- Dans le lab uniquement : rejouer 10 à 12 événements 4625 depuis la même IP, puis un 4624 (`wazuh-logtest` ou vrais événements sur la VM Windows du lab).
- Vérifier que l'alerte sonne ; puis rejouer **le cas normal** (3 échecs puis succès, ou le compte en exception) et vérifier qu'elle ne sonne pas.
- Valider la règle avec `sigma check` et regarder la requête avec `sigma convert` ; la versionner par pull request.

---

## Partie D — Triage (4 points)

**1. Décision : ESCALATE** (1 pt). CONSULT = 0 point : les faits sont clairs, le contexte est anormal, il n'y a pas de doute à lever avant d'escalader. NOTHING = 0 point sur toute la partie D.

**2. Justification modèle (3 pts)** :

> Faits : 25 échecs 4625 sur `adm-lab` depuis `10.0.0.50` en 8 minutes, puis un 4624 LogonType 3 réussi depuis la même IP à 22:23 : le mot de passe a probablement été trouvé.  
> Deux minutes après, `mimikatz.exe` est lancé depuis `C:\Users\Public` (Sysmon 1) et ouvre `lsass.exe` avec GrantedAccess 0x1410 (Sysmon 10), valeur typique des outils de dump.  
> Contexte : `10.0.0.50` n'est ni un jump host ni un scanner, aucune astreinte ni ticket, et `adm-lab` est un compte d'administration : rien n'explique ce comportement, ce n'est pas un faux positif.  
> ATT&CK : T1110 Brute Force, puis T1078 Valid Accounts, puis T1003.001 LSASS Memory (Credential Access).  
> Décision : ESCALATE au Tier 2 / à l'équipe de réponse à incident, priorité haute : compte admin compromis et identifiants probablement volés sur le serveur.  
> Juste après : ouvrir le ticket avec la timeline (heure de Paris), proposer l'isolement de `SRV-LAB-01` et de `10.0.0.50` et la désactivation de `adm-lab` (via l'IR), lister les comptes connectés au serveur (leurs identifiants sont à considérer comme exposés).

**Grille :**
- Faits et enchaînement (échecs → succès → outil de dump → accès LSASS) : **1 pt**
- Contexte qui écarte le faux positif (IP inconnue, pas de ticket, compte admin) : **1 pt**
- Techniques ATT&CK correctes (au moins T1110 et T1003.001) : **0,5 pt**
- Action suivante concrète (ticket, escalade, confinement proposé) : **0,5 pt**

**Variantes acceptées :** les règles qui ont sonné (« Windows Multiple Failed Logons From Same Source » vers 22:17, au 10e échec, puis « Suspicious Process Access to LSASS ») ; mention de T1078 ; mention de l'exécution de l'outil (tactic Execution) ; « le Tier 1 ne confine pas seul, il recommande à l'IR ».  
**Pénalités :** plus de 8 lignes de prose vide : −0,5 ; faits et hypothèses mélangés sans le dire : −0,5 (minimum 0 sur la question).
