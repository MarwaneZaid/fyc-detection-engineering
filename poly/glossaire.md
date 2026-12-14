# Glossaire

Termes du cours, par ordre alphabétique. Chaque terme est aussi défini à sa première occurrence dans le chapitre indiqué.

| Terme | Définition simple | Ch. |
|---|---|---|
| **Alerte** | Signal produit quand une règle estime qu'un comportement mérite attention. Ni preuve ni condamnation. | 1 |
| **Allowlist** | Liste d'exceptions précises (compte, machine) qu'une règle ignore. Documentée, avec un responsable et une date de revue. | 6 |
| **ATT&CK** | Base de connaissances publique (MITRE) des comportements d'attaquants : tactics, techniques, procedures. | 2 |
| **Baseline** | Comportement normal mesuré avant d'écrire ou de régler une règle. | 1, 6 |
| **Brute force** | Technique T1110 : essayer beaucoup de mots de passe sur un compte. Variante : password spray (un mot de passe sur beaucoup de comptes). | 5 |
| **C2 (Command and Control)** | Tactic : la machine compromise est pilotée à distance par l'attaquant. Différente de l'exfiltration. | 2 |
| **Corrélation** | Règle qui regarde plusieurs événements ensemble (par exemple 10 échecs en 5 minutes). | 1, 4 |
| **Detection Engineering** | Méthode pour concevoir, tester et maintenir des détections. | 0 |
| **EDR** | Agent sur un poste ou serveur : détection fine et possibilité d'agir (isoler la machine). | 1 |
| **Event ID** | Numéro d'un type d'événement Windows (4624, 4625…). | 3 |
| **Exfiltration** | Tactic : faire sortir des données de l'entreprise. | 2 |
| **Faux positif / vrai positif** | Alerte sur un comportement normal / alerte sur une vraie attaque. | 1, 6 |
| **GrantedAccess** | Champ Sysmon 10 : droits demandés par un process sur un autre (masque hexadécimal). | 3, 5 |
| **IOC** | Indicator of Compromise : trace technique (hash, IP, domaine). | 2 |
| **Jump host** | Serveur (bastion) par lequel les administrateurs sont censés passer. | 5 |
| **Kill Chain** | Modèle en sept étapes d'une attaque (Lockheed Martin). | 2 |
| **Log** | Ligne de journal : un événement horodaté. | 3 |
| **LogonType** | Champ de 4624 / 4625 : comment la session a été ouverte (3 réseau, 10 bureau à distance). | 3 |
| **LSASS** | Processus Windows (`lsass.exe`) qui garde en mémoire des secrets d'authentification. | 5 |
| **NLA** | Network Level Authentication : authentification avant l'ouverture d'une session RDP. | 5 |
| **Playbook** | Suite d'étapes écrites à l'avance à suivre après une alerte. | 1 |
| **Procedure** | Détail concret d'une attaque chez un acteur : outil, commande, ordre. | 2 |
| **Pyramid of Pain** | Classement des indicateurs selon la difficulté de les changer pour l'attaquant (hash → TTP). | 2 |
| **RDP** | Remote Desktop Protocol : bureau à distance Windows. | 5 |
| **RETEX** | Retour d'expérience après un incident. | 1 |
| **SIEM** | Security Information and Event Management : collecte, normalise, corrèle les logs et alerte. Ne bloque rien. | 1 |
| **Sigma** | Format YAML de règle de détection indépendant du SIEM. | 4 |
| **SOAR** | Outil qui automatise la réponse avec des playbooks. | 1 |
| **SOC** | Security Operations Center : organisation people / process / tech. | 1 |
| **SOP** | Standard Operating Procedure : procédure de triage écrite. | 4 |
| **Sysmon** | Outil Microsoft (Sysinternals) qui journalise process, réseau, accès entre process. | 3 |
| **Tactic** | Le pourquoi : but de l'attaquant à une étape (Credential Access…). | 2 |
| **Technique** | Le comment (T1110, T1003.001). | 2 |
| **Tier 1 / 2 / 3** | Niveaux d'analystes : triage / investigation / expert et réponse à incident. | 1 |
| **Triage** | Tri rapide des alertes : nothing, consult ou escalate, avec justification. | 7 |
| **Tuning** | Réglage d'une règle pour réduire les faux positifs sans perdre de couverture. | 6 |
| **TTP** | Tactics, Techniques and Procedures : les trois niveaux d'ATT&CK ensemble. | 2 |
| **XDR** | EDR étendu à plusieurs sources (mails, identités, réseau, cloud). | 1 |
