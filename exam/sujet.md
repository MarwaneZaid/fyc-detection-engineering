# Examen final — Detection Engineering pour un SOC

**Durée :** 75 minutes · **Total :** 20 points  
**Documents autorisés :** poly + matrice MITRE ATT&CK (hors ligne). Pas d'accès au lab ni à Internet.  
**Issue :** #27 · **Format :** conforme à la consigne ESGI (A — QCM 30 %, B — Mapping 25 %, C — Conception 25 %, D — Triage 20 %)

| Partie | Contenu | Points | Temps conseillé |
|---|---|---|---|
| A — QCM | 20 questions : SOC, SIEM, ATT&CK, Event IDs, FP / TP | 6 | 20 min |
| B — Mapping | 4 extraits de logs → technique ATT&CK + justification | 5 | 15 min |
| C — Conception | Concevoir une détection : hypothèse, logs, brouillon Sigma, FP, test | 5 | 25 min |
| D — Triage | Décision Tier 1 + 5 à 8 lignes de justification | 4 | 15 min |

Toutes les heures sont en heure de Paris, sauf mention contraire.

---

## Partie A — QCM (6 points, 0,3 point par question)

Une seule bonne réponse, sauf mention **(plusieurs réponses)**. Pas de point négatif.

**A1.** Qu'est-ce qu'un SOC ?
- a) Un logiciel de type SIEM que l'on installe sur un serveur
- b) Une organisation : des gens, des processus et des outils qui surveillent le SI, détectent et répondent
- c) Un pare-feu nouvelle génération
- d) Un audit de sécurité réalisé une fois par an

**A2.** Dans un SOC organisé en tiers, qui **enquête** pour confirmer qu'une alerte est une vraie attaque ?
- a) Le Tier 1
- b) Le Tier 2
- c) Le Tier 3
- d) Le SOAR

**A3.** Que fait un SIEM ? **(plusieurs réponses)**
- a) Il collecte les logs de nombreuses machines au même endroit
- b) Il range les logs dans un format commun (parsing)
- c) Il corrèle plusieurs événements et lève des alertes
- d) Il bloque lui-même l'adresse IP de l'attaquant sur le pare-feu

**A4.** Quel outil est un **agent installé sur chaque poste et serveur**, qui voit la machine en détail et peut l'isoler du réseau ?
- a) SIEM
- b) SOAR
- c) EDR
- d) Syslog

**A5.** Quel outil automatise la réponse à l'aide de **playbooks** (bloquer une IP, désactiver un compte, ouvrir un ticket) ?
- a) SOAR
- b) XDR
- c) SIEM
- d) Sysmon

**A6.** Quel est l'ordre du pipeline d'un SIEM vu en cours ?
- a) Collecter → corréler → parser → enrichir → alerter
- b) Parser → collecter → alerter → enrichir → corréler
- c) Collecter → parser → enrichir → corréler → alerter
- d) Collecter → enrichir → alerter → parser → corréler

**A7.** Dans MITRE ATT&CK, une **tactic** représente :
- a) Le comment : un comportement précis de l'attaquant (ex. T1110)
- b) Le pourquoi : l'objectif de l'attaquant à une étape (ex. Credential Access)
- c) Le détail concret : outil, commande, ordre
- d) Un indicateur de compromission (IP, hash)

**A8.** Une machine infectée contacte régulièrement le serveur de l'attaquant pour recevoir des ordres. Quelle tactic ATT&CK ?
- a) Exfiltration
- b) Lateral Movement
- c) Initial Access
- d) Command and Control (C2)

**A9.** Un attaquant essaie **un seul mot de passe très courant** sur **beaucoup de comptes**. Comment s'appelle cette variante du brute force (T1110) ?
- a) Password spraying
- b) Credential dumping
- c) Pass-the-hash
- d) Phishing

**A10.** Dans la Pyramid of Pain (David Bianco), quel niveau est le **plus difficile à changer** pour l'attaquant ?
- a) Les hash de fichiers
- b) Les adresses IP
- c) Les noms de domaine
- d) Les TTP (tactics, techniques, procedures)

**A11.** Dans la Kill Chain (Lockheed Martin), à quelle étape correspond la création d'un service malveillant (événement 7045, journal System) ?
- a) Reconnaissance
- b) Livraison
- c) Installation
- d) Actions sur l'objectif

**A12.** Quel Event ID du journal Security correspond à un **échec** d'ouverture de session ?
- a) 4624
- b) 4625
- c) 4688
- d) 7045

**A13.** Dans un événement 4624, que signifie **LogonType 10** ?
- a) Ouverture de session interactive à distance (bureau à distance, RDP)
- b) Connexion par le réseau (partage de fichiers, par exemple)
- c) Ouverture de session interactive au clavier
- d) Démarrage d'un service

**A14.** À propos de l'événement 4688, quelles affirmations sont vraies ? **(plusieurs réponses)**
- a) Il trace la création d'un processus
- b) Il n'est en général pas activé par défaut
- c) La ligne de commande du processus s'active à part, par stratégie de groupe
- d) C'est un événement Sysmon

**A15.** Quel Event ID **Sysmon** trace l'accès d'un processus à un autre processus (par exemple à `lsass.exe`) ?
- a) Sysmon 1
- b) Sysmon 3
- c) Sysmon 10
- d) Sysmon 11

**A16.** Avec NLA (Network Level Authentication) activé, sous quel LogonType apparaissent souvent les **échecs** RDP ?
- a) 2
- b) 3
- c) 5
- d) 10

**A17.** Une vraie attaque a lieu mais **aucune alerte** ne sonne. C'est :
- a) Un vrai positif
- b) Un faux positif
- c) Un faux négatif
- d) Un vrai négatif

**A18.** Une règle a produit 50 alertes sur la semaine, dont 10 vraies attaques. Quelle est sa **précision** ?
- a) 10 %
- b) 20 %
- c) 50 %
- d) 80 %

**A19.** À propos de Sigma, quelles affirmations sont vraies ? **(plusieurs réponses)**
- a) C'est un format de règle en YAML, indépendant du SIEM
- b) `sigma check` valide la syntaxe de la règle
- c) `sigma convert` montre la requête finale pour le SIEM cible
- d) Windows exécute directement les règles Sigma, sans conversion

**A20.** Le compte `svc_backup` échoue à se connecter chaque nuit et fait sonner la règle brute force. Quelle est la **meilleure** correction ?
- a) Désactiver la règle brute force
- b) Exclure tout le sous-réseau du serveur de sauvegarde
- c) Ajouter une exception précise (ce compte, sur cette machine), documentée : qui, pourquoi, jusqu'à quand
- d) Monter le seuil à 1 000 échecs en 5 minutes

---

## Partie B — Mapping (5 points)

Pour chaque extrait, donne : **la technique ATT&CK** (numéro + nom, sous-technique si possible), **la tactic**, et **une justification** qui cite les champs du log qui t'ont fait conclure (2 à 3 lignes).

**B1. (1 point)** — journal Security

```text
Event ID 4625 ×38, entre 14:02:10 et 14:04:55
IpAddress       : 10.0.8.23
LogonType       : 3
TargetUserName  : 38 comptes différents (a.martin, b.durand, c.leroy, …), un essai par compte
Status          : 0xC000006D
SubStatus       : 0xC000006A (×37), 0xC0000064 (×1)
```

*Rappel : SubStatus 0xC000006A = mauvais mot de passe ; 0xC0000064 = compte inexistant.*

**B2. (1,5 point)** — Microsoft-Windows-Sysmon/Operational

```text
Event ID 10 (ProcessAccess)
UtcTime        : 2026-03-12 08:41:07
SourceImage    : C:\Users\l.petit\Downloads\procdump64.exe
TargetImage    : C:\Windows\System32\lsass.exe
GrantedAccess  : 0x1fffff
SourceUser     : CORP\l.petit   (utilisateur standard, hors équipe IT, aucun ticket de maintenance)
```

**B3. (1,5 point)** — Microsoft-Windows-Sysmon/Operational, deux événements à 30 secondes d'écart

```text
Event ID 1 (Process Create)
Image        : C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe
CommandLine  : powershell.exe -nop -w hidden -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAIABOAGUA…
ParentImage  : C:\Program Files\Microsoft Office\root\Office16\WINWORD.EXE
User         : CORP\m.bernard

Event ID 3 (Network connection)
Image          : C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe
DestinationIp  : 203.0.113.45
DestinationPort: 443
Initiated      : true
```

**B4. (1 point)** — journal Security

```text
Event ID 4624, 2026-03-14 02:47:31 (heure de Paris)
TargetUserName   : finance-adm
LogonType        : 10
IpAddress        : 10.0.5.77   (jump hosts connus : 10.0.0.10 et 10.0.0.11)
WorkstationName  : PC-STAGIAIRE-12
```

---

## Partie C — Conception d'une détection (5 points)

La règle du cours `win_bruteforce_4625.yml` compte les échecs (au moins 10 échecs 4625 depuis la même IP en 5 minutes). Le cours précise que le **succès 4624 juste après la rafale** n'est volontairement pas dans cette règle : c'est le signal qui rend l'alerte critique au triage.

Ton responsable te demande une détection dédiée : **« un brute force qui a réussi »**. En suivant la méthode en 8 étapes, rédige :

1. **Hypothèse et technique** : l'hypothèse en une phrase, la technique et la tactic ATT&CK. (1 pt)
2. **Logs nécessaires** : les Event IDs, les champs utiles, et le prérequis à vérifier sur les machines. (1 pt)
3. **Brouillon de règle Sigma** : la logique, le regroupement, la fenêtre de temps et le seuil. Un brouillon YAML lisible suffit ; la syntaxe parfaite n'est pas exigée. (1,5 pt)
4. **Faux positifs** : au moins deux cas légitimes, et comment tu les traites sans perdre la couverture. (1 pt)
5. **Test** : comment tu prouves dans le lab que la règle sonne, et qu'elle ne sonne pas sur le cas normal. (0,5 pt)

---

## Partie D — Triage Tier 1 (4 points)

Tu es Tier 1. Le SIEM vient de lever l'alerte **« Suspicious Process Access to LSASS »** sur `SRV-LAB-01`. Tu rassembles la timeline de la machine :

| Heure (Paris) | Source | Événement |
|---|---|---|
| 22:14 → 22:22 | Security | 25 × **4625** sur le compte `adm-lab`, toutes depuis `10.0.0.50` (SubStatus 0xC000006A) |
| 22:17 | SIEM | Alerte « Windows Multiple Failed Logons From Same Source » (`10.0.0.50`) |
| 22:23 | Security | **4624**, LogonType **3**, compte `adm-lab`, IpAddress `10.0.0.50` |
| 22:25 | Sysmon 1 | Création de `C:\Users\Public\mimikatz.exe`, parent `cmd.exe`, utilisateur `adm-lab` |
| 22:25 | Sysmon 10 | SourceImage `C:\Users\Public\mimikatz.exe` → TargetImage `lsass.exe`, GrantedAccess **0x1410** |

Contexte vérifié : `10.0.0.50` n'est ni un jump host, ni un scanner de vulnérabilités connu. Aucune astreinte ni aucun ticket de maintenance n'est prévu ce soir sur `SRV-LAB-01`. `adm-lab` est un compte d'administration.

1. **Décision** : NOTHING, CONSULT ou ESCALATE ? (1 pt)
2. **Justification en 5 à 8 lignes** : les faits, l'enchaînement, ce qui écarte un faux positif, les techniques ATT&CK en jeu, et ce que tu fais juste après. (3 pts)
