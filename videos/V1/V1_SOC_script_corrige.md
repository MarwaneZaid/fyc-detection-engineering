# V1 — Qu'est-ce qu'un SOC ?

- **Durée cible** : 5 min (3 min avant, allongée pour les ajouts demandés par le mentor)
- **Responsable** : Marwane (pilotage / V1)
- **Issue** : #1
- **Poly** : chapitre 1 (voir `poly_chap1_SOC_definitions.md`)

## Ce qui change (demande du mentor)

1. Ajout des notions **EDR, XDR, SOAR**.
2. Ajout d'une partie **SIEM** avec une solution **on-premise** et une solution **cloud**, et pourquoi la mettre dans la partie SOC.
3. Ajout des **définitions** du mentor : baseline utilisateur, playbook, faux positif, vrai positif.
4. Ajout du point « un **SOC mature** automatise une partie du workflow » (retour du mentor sur V0).
5. Chaque sigle est expliqué **avant** d'être utilisé (RETEX, IR, tiers).

## Objectif pédagogique

À la fin de la vidéo, l'étudiant peut :
- définir un SOC, ses 3 piliers et les rôles Tier 1 / 2 / 3 ;
- distinguer SIEM, EDR, XDR et SOAR ;
- expliquer la différence entre un SIEM on-premise et un SIEM cloud ;
- ne pas confondre SOC et SIEM.

## Storyboard

| Temps | Écran | VO |
|---|---|---|
| 0:00 | Titre « SOC ≠ logiciel » | Accroche : on n'achète pas un SOC, on le construit. |
| 0:25 | 3 blocs People / Process / Tech | Les trois piliers. |
| 1:10 | Pyramide des tiers | Tier 1 trie, Tier 2 enquête, Tier 3 expert. |
| 1:50 | Tableau SIEM / EDR / XDR / SOAR | Ce que chaque outil voit et fait. |
| 3:00 | Deux colonnes : on-premise / cloud | Le SIEM, deux façons de le mettre en place. |
| 4:00 | Fiche de définitions | Baseline, faux/vrai positif, playbook. |
| 4:30 | Boucle detect → learn + bloc « automatisé » | Le SOC mature boucle et automatise. |
| 5:00 | CTA | Prochaine vidéo : le SIEM en détail. |

## Script VO (oral terrain)

### 0:00 — Accroche

« Un SOC, Security Operations Center, ce n'est pas un logiciel que tu installes un vendredi soir. C'est une organisation. Concrètement, c'est une équipe, des règles de travail et des outils, qui surveillent le système d'information, détectent les attaques et y répondent. Dans cette vidéo, on pose le vocabulaire. »

### 0:25 — Les trois piliers

« Trois piliers. Les gens : les analystes, les ingénieurs de détection, et ceux qui répondent aux incidents. Les processus : comment on trie une alerte, comment on la remonte à un niveau supérieur, et comment on apprend de chaque incident. Ce retour d'expérience s'appelle le RETEX. Et la technique : la collecte des logs, le SIEM, l'EDR, les tickets. La technique est au service des processus, pas l'inverse. »

### 1:10 — Les trois niveaux (tiers)

« Trois niveaux, qu'on appelle les tiers. Le Tier 1 reçoit les alertes et décide vite : rien à signaler, à regarder, ou à remonter. Le Tier 2 enquête : il confirme si c'est une vraie attaque. Le Tier 3 est l'expert : il traite les cas difficiles et améliore les règles de détection. Quand l'incident est grave, l'équipe de réponse à incident, qu'on appelle l'IR, contient l'attaque. »

### 1:50 — Les outils : SIEM, EDR, XDR, SOAR

« Maintenant, les outils. Quatre sigles à connaître.

Le SIEM collecte les logs de tout le réseau et lève des alertes. Il voit large.

L'EDR, Endpoint Detection and Response, est un agent installé sur chaque poste et chaque serveur. Il voit en détail ce qui se passe sur la machine, et il peut agir : par exemple, isoler la machine du réseau.

Le XDR est un EDR étendu. Il réunit plusieurs sources : les postes, les mails, les identités, le réseau, le cloud. Le but : voir l'attaque en entier.

Le SOAR, Security Orchestration, Automation and Response, automatise la réponse. Par exemple : bloquer une adresse IP, désactiver un compte, ouvrir un ticket. Il suit des playbooks.

Retiens : le SIEM voit tout le réseau, l'EDR voit une machine en détail, le XDR réunit plusieurs sources, et le SOAR automatise. »

### 3:00 — Le SIEM : on-premise ou cloud

« Zoom sur le SIEM. Il collecte, range, corrèle et alerte. Il ne bloque rien : il donne de la visibilité. On peut le mettre en place de deux façons.

Première façon : on-premise, c'est-à-dire chez soi. Le SIEM tourne sur les serveurs de l'entreprise. Exemples : Wazuh, Elastic, Splunk Enterprise. L'entreprise garde le contrôle total de ses données, mais elle doit l'installer et le maintenir.

Deuxième façon : le cloud. Le SIEM est hébergé par un fournisseur. Exemples : Microsoft Sentinel, Google SecOps, Splunk Cloud. On démarre vite et la maintenance est faite par le fournisseur. Mais les données sont chez lui, et le coût dépend du volume de logs.

Le choix dépend des données, du budget et de l'équipe. Dans ce cours, on utilise Wazuh en on-premise, avec Docker. Les idées sont les mêmes partout. »

### 4:00 — Définitions utiles

« Quelques définitions pour la suite. Une baseline, c'est le comportement normal d'un utilisateur : on la mesure avant d'écrire des règles. Un faux positif, c'est une alerte alors que tout est normal. Un vrai positif, c'est une vraie attaque. Un playbook, ce sont les étapes à suivre après une alerte, pour la qualifier : faux positif ou vrai positif. »

### 4:30 — Le SOC mature

« Un SOC mature boucle : il détecte, il apprend, il améliore ses règles. Et il automatise une partie du travail : le tri des faux positifs, la qualification de l'alerte, et une partie de l'investigation, comme la collecte du contexte autour d'un compte ou d'une adresse IP. L'analyste garde les décisions difficiles. »

### 5:00 — Conclusion

« Si tu retiens une seule phrase : sans gens et sans process, le meilleur SIEM du marché ne fait qu'accélérer le bruit. Dans la prochaine vidéo, on regarde où naît l'alerte : le SIEM. »

## Pourquoi parler du SIEM dans la partie SOC ?

- Le SIEM est l'outil central du SOC : les analystes y voient les alertes toute la journée.
- On donne le contexte avant la vidéo V2 : l'étudiant sait où se place le SIEM avant de voir comment il marche.
- La comparaison on-premise / cloud montre les vrais choix d'une entreprise (données, budget, équipe).
- Elle relie notre lab (Wazuh) à ce qu'on voit en entreprise.

## Définitions à l'écran

| Terme | Définition |
|---|---|
| **SOC** | Organisation qui surveille, détecte et répond aux incidents (people, process, tech) |
| **SIEM** | Collecte les logs, corrèle, alerte. Ne bloque rien |
| **EDR** | Agent sur la machine : détecte et peut agir (isoler) |
| **XDR** | EDR étendu à plusieurs sources (postes, mails, identités, réseau, cloud) |
| **SOAR** | Automatise la réponse avec des playbooks |
| **Baseline utilisateur** | Comportement normal d'un utilisateur, mesuré avant d'écrire les règles |
| **Playbook** | Étapes à suivre après une alerte : faux positif ou vrai positif |
| **Faux positif / Vrai positif** | Alerte sans attaque / alerte pour une vraie attaque |
| **RETEX** | Retour d'expérience après un incident |

> Le SOAR est une **notion** dans ce cours (exclu de la pratique en séance 1, ajouté en définition à la demande du mentor).

## Pour la voix (retour du mentor sur V0)

Écrire les mots difficiles comme ils se prononcent, et **tester 20 secondes** avant de refaire toute la voix. À valider à l'oreille :

| Mot | À écrire pour la voix |
|---|---|
| SIEM | sime |
| EDR | E D R |
| XDR | X D R |
| SOAR | sor |
| IR | I R |
| RETEX | rétex |
| Tier | tire |
| Wazuh | ouazou |
| Splunk | splonk |

Parler plus lentement : le public découvre les mots.

## Checklist prod

- [ ] VO enregistrée / TTS validée (test de 20 s fait)
- [ ] Schéma piliers + tiers
- [ ] Tableau SIEM / EDR / XDR / SOAR
- [ ] Slide on-premise / cloud
- [ ] Slide définitions
- [ ] Slide « SOC mature » (workflow en partie automatisé)
- [ ] Sous-titres
- [ ] Relecture Victor (forme)
- [ ] Label mentor
