# Quiz par vidéo — V1 à V14

QCM à réponse unique, 4 ou 5 questions par vidéo, construits uniquement à partir de la narration de chaque vidéo (sous-titres `videos/Vn/*.srt`). La bonne réponse et une explication d'une ligne suivent chaque question.

Version Moodle : `moodle_quiz.gift` (même contenu). Import : voir `README.md`.

## V1 — Qu'est-ce qu'un SOC ?

**1.** Selon la vidéo, un SOC, c'est d'abord :

- a) Un pare-feu placé devant le réseau
- b) Un logiciel qu'on installe sur un serveur
- c) Une organisation : des gens, des processus et des outils
- d) Un SIEM configuré par un prestataire

> **Réponse : c** — Un SOC n'est pas un logiciel : c'est une équipe, des règles de travail et des outils, au service des processus.

**2.** Quel est le rôle du Tier 1 ?

- a) Enquêter pour confirmer une vraie attaque
- b) Recevoir les alertes et décider vite : rien à signaler, à regarder ou à remonter
- c) Améliorer les règles de détection
- d) Contenir l'attaque quand l'incident est grave

> **Réponse : b** — Le Tier 1 fait le triage ; le Tier 2 enquête, le Tier 3 est l'expert, l'équipe IR contient l'incident.

**3.** Quel outil automatise la réponse avec des playbooks ?

- a) L'EDR
- b) Le SIEM
- c) Le SOAR
- d) Le XDR

> **Réponse : c** — SIEM voit large, EDR voit une machine, XDR réunit les sources, SOAR automatise.

**4.** Microsoft Sentinel est un exemple de :

- a) SIEM cloud
- b) EDR
- c) SIEM on-premise
- d) Playbook

> **Réponse : a** — Sentinel, Google SecOps et Splunk Cloud sont des SIEM cloud ; Wazuh, Elastic et Splunk Enterprise peuvent être on-premise.

**5.** Qu'est-ce qu'une baseline ?

- a) La liste des étapes après une alerte
- b) Le comportement normal, mesuré avant d'écrire des règles
- c) Une alerte sur une vraie attaque
- d) Le niveau de gravité minimal d'une règle

> **Réponse : b** — La baseline est le comportement normal ; on la mesure avant d'écrire des règles.

## V2 — Le SIEM

**1.** Quelle phrase résume le rôle d'un SIEM selon la vidéo ?

- a) Il remplace l'antivirus sur les postes
- b) Il ne protège pas, il ne bloque rien : il donne de la visibilité
- c) Il chiffre les logs pour les protéger
- d) Il bloque les attaques en temps réel

> **Réponse : b** — Un SIEM ne bloque rien. Sans bonnes règles, ce n'est qu'une grosse base de données.

**2.** Quel est l'ordre des cinq étapes du pipeline SIEM ?

- a) Collecter, parser, enrichir, corréler, alerter
- b) Parser, collecter, corréler, enrichir, alerter
- c) Collecter, corréler, parser, alerter, enrichir
- d) Enrichir, collecter, parser, alerter, corréler

> **Réponse : a** — Collecter, parser, enrichir, corréler, alerter : les cinq mots à retenir.

**3.** Que veut dire « parser » un log ?

- a) Le découper en champs : compte, IP source, numéro d'événement, heure
- b) Lui ajouter la technique ATT&CK
- c) Le supprimer s'il est inutile
- d) L'envoyer au SIEM par syslog

> **Réponse : a** — Parser découpe le log brut en champs pour pouvoir chercher et comparer ; ajouter du contexte, c'est enrichir.

**4.** Après une rafale de 4625, quel événement rend l'alerte encore plus grave ?

- a) Un 4624 réussi depuis la même adresse IP juste après
- b) Un second 4625 isolé le lendemain
- c) Un 7045 dans le journal System
- d) Un 4688 de la même machine

> **Réponse : a** — Un 4624 juste après la rafale signifie que le mot de passe a peut-être été trouvé.

**5.** Que mesure le TTD (time to detect) ?

- a) Le temps de traitement d'un ticket
- b) Le temps entre le début de l'attaque et l'alerte
- c) Le temps entre l'alerte et l'action
- d) Le temps d'installation du SIEM

> **Réponse : b** — TTD = début de l'attaque → alerte ; TTR = alerte → action.

## V3 — MITRE ATT&CK

**1.** Dans ATT&CK, une tactic décrit :

- a) Le pourquoi : l'objectif de l'attaquant à cette étape
- b) Le comment : le comportement précis
- c) Un hash de fichier malveillant
- d) Le détail concret : outil, commande, ordre

> **Réponse : a** — Tactic = pourquoi ; technique = comment ; procedure = détail concret.

**2.** Le brute force et le vol de LSASS relèvent de quelle tactic ?

- a) Persistence
- b) Lateral Movement
- c) Credential Access
- d) Exfiltration

> **Réponse : c** — Les deux premiers cas du cours sont en Credential Access ; le RDP relève de Lateral Movement.

**3.** Que dit la vidéo sur Command and Control (C2) et Exfiltration ?

- a) Le C2 est une technique de l'exfiltration
- b) L'exfiltration est une sous-technique du C2
- c) Ce sont deux tactics différentes
- d) C'est la même tactic sous deux noms

> **Réponse : c** — C2 = l'attaquant pilote la machine à distance ; exfiltration = faire sortir des données. Deux blocs différents.

**4.** Que désigne T1003.001 ?

- a) Le bureau à distance
- b) Le brute force
- c) L'exécution PowerShell
- d) OS Credential Dumping, version LSASS (sous-technique)

> **Réponse : d** — T1003 = OS Credential Dumping ; la sous-technique .001 vise précisément la mémoire de LSASS.

**5.** Une alerte « PowerShell encodé » peut être mappée sur :

- a) T1021.001
- b) T1110
- c) T1059.001
- d) T1003.001

> **Réponse : c** — T1059.001 = exécution PowerShell ; la connexion réseau suspecte associée peut pointer vers T1071 (C2).

## V4 — Kill Chain et Pyramid of Pain

**1.** Qui a créé la Kill Chain, et combien d'étapes compte-t-elle ?

- a) Lockheed Martin, 7 étapes
- b) Microsoft, 5 étapes
- c) MITRE, 14 étapes
- d) David Bianco, 6 étapes

> **Réponse : a** — La Kill Chain de Lockheed Martin a 7 étapes ; la Pyramid of Pain de David Bianco a 6 niveaux.

**2.** La création d'un service (événement 7045, journal System) correspond à quelle étape de la Kill Chain ?

- a) Reconnaissance
- b) Livraison
- c) Exploitation
- d) Installation

> **Réponse : d** — À l'étape installation, l'attaquant s'installe durablement : service, tâche planifiée, clé de registre.

**3.** Dans la Pyramid of Pain, quel indicateur est le plus facile à changer pour l'attaquant ?

- a) Les artefacts réseau et système
- b) Les TTP
- c) Les outils
- d) Les hash de fichiers

> **Réponse : d** — Ajouter une lettre à un fichier change complètement son hash : c'est le bas de la pyramide.

**4.** Pourquoi le cours vise-t-il les TTP plutôt que les adresses IP ?

- a) Parce que les SIEM ne lisent pas les IP
- b) Parce que les IP sont illégales à collecter
- c) Parce que le comportement reste le même même si l'IP, le pays ou l'outil change
- d) Parce que les TTP sont plus faciles à détecter

> **Réponse : c** — Une IP bloquée se remplace en dix minutes ; une détection de comportement fonctionne encore.

**5.** Que fait-on des IP et des hash, selon la vidéo ?

- a) On les garde comme complément, car ils sont rapides à mettre en place
- b) On les utilise comme seule détection
- c) On les supprime des règles
- d) On les remplace par des noms de domaine

> **Réponse : a** — On ne les jette pas : ils complètent, mais l'effort principal va vers le haut de la pyramide.

## V5 — Les logs Windows

**1.** Que signifie l'Event ID 4625 ?

- a) Installation d'un service
- b) Ouverture de session réussie
- c) Échec d'ouverture de session
- d) Création d'un processus

> **Réponse : c** — 4625 = échec ; 4624 = succès ; 4688 = création de processus.

**2.** Que signifie LogonType 3 ?

- a) Ouverture au clavier
- b) Bureau à distance (RDP)
- c) Service Windows
- d) Connexion par le réseau

> **Réponse : d** — 3 = connexion par le réseau ; 10 = bureau à distance.

**3.** Quel est le piège classique avec l'événement 4688 ?

- a) Il n'est en général pas activé par défaut
- b) Il ne contient jamais le nom du programme
- c) Il est écrit deux fois
- d) Il n'existe que sur Linux

> **Réponse : a** — La création de processus n'est souvent pas auditée par défaut, et la ligne de commande s'active à part par stratégie de groupe.

**4.** Quelle commande permet de vérifier que l'audit est actif avant d'écrire une règle ?

- a) ipconfig
- b) auditpol
- c) netstat
- d) tasklist

> **Réponse : b** — auditpol affiche la stratégie d'audit : une règle sur un événement jamais écrit ne sonnera jamais.

## V6 — Sysmon

**1.** Qu'est-ce que Sysmon ?

- a) Un outil gratuit de Microsoft (Sysinternals) qui s'installe comme un service et écrit ses propres journaux
- b) Un antivirus
- c) Un SIEM open source
- d) Un module de Wazuh

> **Réponse : a** — Sysmon (System Monitor) fait partie de la suite Sysinternals de Microsoft.

**2.** Que trace Sysmon 3 ?

- a) La création de processus
- b) L'accès d'un processus à un autre
- c) Une ouverture de session
- d) Une connexion réseau initiée par un processus

> **Réponse : d** — Sysmon 3 sert notamment à repérer le C2 ; Sysmon 1 = création de processus, Sysmon 10 = accès à un processus.

**3.** Quel événement Sysmon voit un programme lire la mémoire de LSASS ?

- a) Sysmon 10
- b) Sysmon 3
- c) Sysmon 4625
- d) Sysmon 1

> **Réponse : a** — Sysmon 10 = ProcessAccess. Attention, 4625 est un Event ID du journal Security, pas de Sysmon.

**4.** La configuration Sysmon ne demande pas l'événement 10 sur lsass.exe. Que se passe-t-il ?

- a) Le SIEM reconstruit l'événement
- b) La règle LSASS ne verra jamais rien, même parfaitement écrite
- c) Windows l'écrit à la place dans Security
- d) Sysmon l'écrit quand même par défaut

> **Réponse : b** — Sysmon n'écrit que ce que sa configuration demande : la configuration décide de la couverture et du bruit.

## V7 — La méthode de détection

**1.** Combien d'étapes compte la méthode de Detection Engineering du cours ?

- a) 8
- b) 5
- c) 6
- d) 10

> **Réponse : a** — Technique, hypothèse, logs, règle, simulation, vérification, faux positifs, procédure.

**2.** Quelle étape vient juste après le choix de la technique ?

- a) Formuler l'hypothèse
- b) Traiter les faux positifs
- c) Écrire la règle
- d) Simuler l'attaque

> **Réponse : a** — Étape 2 : l'hypothèse, par exemple « une même IP enchaîne des échecs de connexion ».

**3.** Où simule-t-on l'attaque (étape 5) ?

- a) Dans notre lab, jamais sur un système qui n'est pas le nôtre
- b) Sur n'importe quel serveur exposé sur Internet
- c) Sur le réseau de production du client
- d) Sur le poste d'un collègue

> **Réponse : a** — La simulation se fait dans le lab, sur un système qui nous appartient.

**4.** Que désigne une SOP ?

- a) Un type de LogonType
- b) Un indicateur de compromission
- c) La procédure opérationnelle standard : qui regarde l'alerte, quoi vérifier, quand escalader
- d) Une règle Sigma

> **Réponse : c** — SOP = Standard Operating Procedure, écrite à l'étape 8.

## V8 — Écrire une règle Sigma

**1.** Qu'est-ce que Sigma ?

- a) Un agent Windows
- b) Un langage de requête propre à Wazuh
- c) Un SIEM commercial
- d) Un format de règle en YAML, indépendant du SIEM

> **Réponse : d** — On écrit la règle une fois ; un outil de conversion la traduit dans le langage du SIEM.

**2.** Vers quoi convertit-on les règles Sigma pour le lab Wazuh ?

- a) Un playbook SOAR
- b) Une configuration Sysmon
- c) Une requête OpenSearch, la base de l'indexer de Wazuh
- d) Un script PowerShell

> **Réponse : c** — L'indexer de Wazuh repose sur OpenSearch.

**3.** Quel champ d'une règle Sigma la relie à MITRE ATT&CK ?

- a) tags
- b) logsource
- c) id
- d) level

> **Réponse : a** — Les tags portent la tactic et la technique (ex. T1003.001) ; id est un UUID unique.

**4.** Quelles deux commandes passe-t-on avant chaque pull request ?

- a) auditpol et sysmon
- b) docker up et docker down
- c) sigma check et sigma convert
- d) git push et git pull

> **Réponse : c** — sigma check valide la syntaxe, sigma convert montre la requête finale.

## V9 — Cas 1 : brute force (4625)

**1.** Qu'est-ce qu'un password spray ?

- a) Beaucoup de mots de passe sur un seul compte
- b) Le vol de la mémoire de LSASS
- c) Une connexion RDP depuis un jump host
- d) Un seul mot de passe très courant sur beaucoup de comptes

> **Réponse : d** — Le spray est une variante du brute force T1110 ; chaque essai raté laisse un 4625.

**2.** À quoi sert le champ SubStatus d'un 4625 ?

- a) À donner l'adresse IP source
- b) À donner le motif de l'échec, par exemple mauvais mot de passe ou compte inexistant
- c) À donner le nom de la machine
- d) À donner la technique ATT&CK

> **Réponse : b** — Les trois champs qui comptent : IP source, compte visé, SubStatus.

**3.** Quelle est l'hypothèse de la règle du cours ?

- a) Un échec suivi d'un 4688
- b) Cent échecs par jour sur tout le réseau
- c) Un seul échec 4625
- d) Au moins dix échecs depuis la même adresse IP en cinq minutes

> **Réponse : d** — C'est une règle de corrélation : elle compte des événements dans une fenêtre de temps.

**4.** Une rafale de 4625 est suivie d'un succès de la même IP. Que fait-on ?

- a) On classe : un succès prouve que c'est l'utilisateur
- b) On supprime la règle
- c) On escalade
- d) On surveille sans rien faire

> **Réponse : c** — Rafale sans succès depuis une source inconnue : à surveiller. Rafale puis succès : on escalade.

## V10 — Cas 2 : LSASS

**1.** Pourquoi LSASS intéresse-t-il un attaquant ?

- a) Il contient les règles du SIEM
- b) Il garde des secrets d'authentification en mémoire
- c) Il gère les connexions réseau
- d) Il stocke les logs Security

> **Réponse : b** — Lire cette mémoire permet de voler des secrets et de s'en servir ailleurs dans le réseau (T1003.001).

**2.** Dans un Sysmon 10, quel champ indique les droits demandés sur le processus cible ?

- a) SourceImage
- b) GrantedAccess
- c) TargetImage
- d) LogonType

> **Réponse : b** — SourceImage = qui accède, TargetImage = la cible (lsass.exe), GrantedAccess = les droits demandés.

**3.** Quelles valeurs de GrantedAccess sont typiques des outils de dump selon la vidéo ?

- a) 0x0, 0x1, 0x2
- b) 0x1010, 0x1410, 0x1FFFFF
- c) 4624, 4625, 4688
- d) 10, 3, 2

> **Réponse : b** — Ces masques en hexadécimal demandent la lecture de la mémoire du processus.

**4.** Windows propose la protection de LSASS et Credential Guard. Pourquoi détecter quand même ?

- a) Parce que ces protections ralentissent Windows
- b) Parce qu'une protection peut être contournée
- c) Parce qu'elles désactivent Sysmon
- d) Parce qu'elles n'existent pas sur serveur

> **Réponse : b** — Prévention et détection se complètent : une protection peut être contournée.

## V11 — Cas 3 : RDP et comptes à risque

**1.** Quel événement laisse une session RDP réussie ?

- a) 4624 avec LogonType 10
- b) 4688
- c) Sysmon 3
- d) 4625 avec LogonType 3

> **Réponse : a** — LogonType 10 = ouverture de session interactive à distance (RDP).

**2.** Avec NLA, sous quel LogonType apparaissent souvent les échecs RDP ?

- a) 2
- b) 3
- c) 5
- d) 10

> **Réponse : b** — Ne bâtis pas une règle uniquement sur le LogonType 10 pour les échecs.

**3.** Qu'est-ce qu'un jump host ?

- a) Un serveur de sauvegarde
- b) Le serveur bastion par lequel les administrateurs sont censés passer
- c) Un poste compromis
- d) Le serveur de l'attaquant

> **Réponse : b** — Une connexion admin qui ne vient pas d'un jump host connu est suspecte.

**4.** Qu'est-ce que la règle RDP du cours ne sait pas juger ?

- a) Si l'heure de connexion est normale pour cette personne
- b) Le LogonType
- c) Le nom du compte
- d) L'adresse IP source

> **Réponse : a** — Une connexion à 3 h du matin se vérifie au triage, pas dans la règle Sigma.

## V12 — Tuning et faux positifs

**1.** Pourquoi le faux négatif est-il le plus dangereux ?

- a) Parce qu'il crée beaucoup d'alertes
- b) Parce que c'est une vraie attaque sans alerte : personne ne la voit
- c) Parce qu'il coûte cher en licence
- d) Parce qu'il bloque le SIEM

> **Réponse : b** — Faux négatif = vraie attaque, aucune alerte.

**2.** Sur 100 alertes, 20 sont de vraies attaques. Quelle est la précision ?

- a) 20 %
- b) 5 %
- c) 100 %
- d) 80 %

> **Réponse : a** — Précision = vrais positifs / (vrais positifs + faux positifs) = 20 / 100.

**3.** Quelle exception (allowlist) est correcte ?

- a) Exclure tous les comptes de service
- b) Exclure tout le réseau du service informatique
- c) Exclure un compte sur une machine, et documenter qui, pourquoi et jusqu'à quand
- d) Désactiver la règle la nuit

> **Réponse : c** — Une exception doit être précise et documentée, sinon on crée un angle mort.

**4.** Quelle est la bonne méthode de tuning ?

- a) Supprimer les règles qui sonnent trop
- b) Mesurer avant, changer une seule chose, mesurer après
- c) Changer plusieurs réglages d'un coup pour gagner du temps
- d) Baisser la gravité de toutes les règles

> **Réponse : b** — Une seule chose à la fois, versionnée par pull request, mesurée sur la même durée.

**5.** Avant de retirer une règle, que faut-il faire ?

- a) Prévenir l'attaquant
- b) Rien, une règle inutile se retire sans trace
- c) La supprimer en silence
- d) Noter la raison et la date, et vérifier qu'une autre règle couvre la même technique ATT&CK

> **Réponse : d** — Retirer une règle sans remplaçante, c'est créer un angle mort.

## V13 — Triage Tier 1

**1.** Quelles sont les trois décisions de triage du Tier 1 ?

- a) Block, Allow, Ignore
- b) Low, Medium, High
- c) Detect, Contain, Recover
- d) Nothing, Consult, Escalate

> **Réponse : d** — Nothing = bruit expliqué ; Consult = doute ; Escalate = signal fort.

**2.** Que signifie « Consult » ?

- a) Je ferme l'alerte sans justification
- b) Le bruit est expliqué
- c) Je remonte immédiatement à l'IR
- d) J'ai un doute, je demande un avis ou une information

> **Réponse : d** — Consult : on lève un doute avant de décider.

**3.** Accès à un compte admin depuis une IP inconnue, en pleine nuit, sans astreinte au planning. Décision ?

- a) Supprimer l'alerte
- b) Nothing
- c) Consult
- d) Escalate

> **Réponse : d** — Faits clairs et contexte anormal : escalate.

**4.** La même alerte vient d'un jump host connu, avec une astreinte documentée. Décision ?

- a) Escalate
- b) Nothing, avec la justification écrite
- c) Isoler la machine
- d) Consult obligatoire

> **Réponse : b** — Le contexte explique l'alerte, mais l'analyste écrit toujours pourquoi.

## V14 — Rapport d'incident

**1.** Pour qui écrit-on le rapport d'incident ?

- a) Pour quelqu'un de non technique qui n'a que deux minutes
- b) Uniquement pour l'équipe juridique
- c) Pour l'attaquant
- d) Pour un expert qui lira les logs bruts

> **Réponse : a** — Une ou deux pages, lisibles par un manager pressé ; les détails techniques vont en annexe.

**2.** Quelles sont les six parties du rapport, dans l'ordre ?

- a) Résumé, timeline, IoC, impact, actions, recommandations
- b) Résumé, coupables, timeline, IoC, impact, actions
- c) IoC, logs, résumé, actions, impact, annexes
- d) Timeline, résumé, impact, IoC, recommandations, actions

> **Réponse : a** — Résumé, timeline, IoC, impact, actions, recommandations.

**3.** Que sont les IoC ?

- a) Les indicateurs de compromission : IP, comptes, machines, hash
- b) Les étapes de la Kill Chain
- c) Les membres de l'équipe IR
- d) Les recommandations

> **Réponse : a** — Les autres équipes peuvent chercher ces traces techniques chez elles.

**4.** Laquelle de ces phrases est un fait (et non une hypothèse) ?

- a) Le compte a été utilisé à 22 h 20
- b) L'attaquant est sûrement un ancien employé
- c) Le serveur était visé depuis des semaines
- d) L'attaquant voulait voler des données

> **Réponse : a** — On sépare les faits des hypothèses et on dit ce qui est sûr.

**5.** Que faut-il faire avec les heures dans la timeline ?

- a) Les arrondir à l'heure près
- b) Utiliser toujours le même fuseau horaire, et l'écrire
- c) Mélanger UTC et heure locale selon la source
- d) Les mettre en annexe seulement

> **Réponse : b** — Sans heure exacte et fuseau écrit, impossible de relier les événements entre eux.

