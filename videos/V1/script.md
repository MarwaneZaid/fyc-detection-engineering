# V1 — Qu'est-ce qu'un SOC ?

- **Auteur / tournage** : Marwane Zaid (base corrigée forme : Victor)
- **Durée cible** : 5–6 min (maximum 8 min, consigne ESGI)
- **Relu par** : Victor (forme)
- **Issue** : #1
- **Poly lié** : Chap.1 SOC
- **Message clé** : Un SOC est une organisation ; le SIEM est un outil ; une part du workflow mature est automatisée.
- **Statut** : 2026-12-15 — ajout de MITRE ATT&CK en bref (déplacé depuis V0, qui doit tenir en 3 min). Le détail reste dans V3.
- **Feedback mentor** : `feedback/2026-12-mentor-videos.md`

> Texte à dire en voix off. Rythme : environ 130 mots par minute.

## 0:00 → 0:40 — Accroche

**À l'écran** : Titre « SOC ≠ logiciel ».

**Texte à dire** :

Un SOC, Security Operations Center, ce n’est pas un logiciel que tu installes un vendredi soir. C’est une organisation. Concrètement : une équipe, des règles de travail et des outils, qui surveillent le système d’information, détectent les attaques et y répondent. Dans cette vidéo, on pose le vocabulaire.

## 0:40 → 1:20 — Les trois piliers

**À l'écran** : People / Process / Tech.

**Texte à dire** :

Trois piliers. Les gens : les analystes, les ingénieurs de détection, et ceux qui répondent aux incidents. Les processus : comment on trie une alerte, comment on la remonte à un expert, et comment on apprend de chaque incident. Ce retour d’expérience s’appelle le RETEX. Et la technique : la collecte des logs, c’est-à-dire les journaux d’événements des machines, puis le SIEM, l’EDR et les tickets. On les détaille dans quelques minutes. La technique est au service des processus, pas l’inverse.

## 1:20 → 2:00 — Les tiers

**À l'écran** : Pyramide Tier 1 / 2 / 3 + IR.

**Texte à dire** :

Trois niveaux, qu’on appelle les tiers. Le Tier 1 reçoit les alertes et décide vite : rien à signaler, à regarder, ou à remonter. Ce tri s’appelle le triage. Le Tier 2 enquête : il confirme si c’est une vraie attaque. Le Tier 3 est l’expert : cas difficiles et amélioration des règles. Quand l’incident est grave, l’équipe de réponse à incident, qu’on appelle I R, contient l’attaque : elle l’empêche de s’étendre.

## 2:00 → 3:10 — SIEM, EDR, XDR, SOAR

**À l'écran** : Tableau 4 colonnes SIEM / EDR / XDR / SOAR.

**Texte à dire** :

Quatre sigles à connaître.

Le SIEM collecte les logs de tout le réseau et lève des alertes. Il voit large.

L’EDR, Endpoint Detection and Response, est un agent sur chaque poste et serveur. Il voit la machine en détail, et il peut agir : par exemple isoler la machine du réseau.

Le XDR est un EDR étendu. Il réunit plusieurs sources : postes, mails, identités, réseau, cloud. Le but : voir l’attaque en entier.

Le SOAR automatise la réponse avec des playbooks. Un playbook, c’est une liste d’étapes écrites à l’avance : bloquer une adresse I P, désactiver un compte, ouvrir un ticket.

Retiens : SIEM voit large, EDR voit une machine, XDR réunit les sources, SOAR automatise.

## 3:10 → 4:10 — SIEM on-premise ou cloud

**À l'écran** : Deux colonnes on-premise / cloud.

**Texte à dire** :

Zoom sur le SIEM. Il collecte, range, corrèle et alerte. Il ne bloque rien : il donne de la visibilité.

On-premise : chez soi, sur les serveurs de l’entreprise. Exemples : Wazuh, Elastic, Splunk Enterprise. Contrôle des données, mais installation et maintenance à charge.

Cloud : hébergé par un fournisseur. Exemples : Microsoft Sentinel, Google SecOps, Splunk Cloud. On démarre vite ; la maintenance est chez le fournisseur. Les données sont chez lui ; le coût suit le volume de logs.

Le choix dépend du client : données, budget, équipe. Beaucoup de clients sont en cloud ; l’on-prem existe encore, c’est moins la tendance. Dans ce cours, lab Wazuh en local avec Docker. Les idées sont les mêmes partout.

## 4:10 → 4:40 — Définitions utiles

**À l'écran** : Baseline · Faux/vrai positif · Playbook.

**Texte à dire** :

Quelques définitions. Une baseline, c’est le comportement normal : on la mesure avant d’écrire des règles. Un faux positif : une alerte alors que tout est normal. Un vrai positif : une alerte sur une vraie attaque. Un playbook, on l’a vu : les étapes à suivre après une alerte.

## 4:40 → 5:40 — MITRE ATT&CK en bref

**À l'écran** : Six tactics, chacune dans son propre bloc : Initial Access, Execution, Persistence, Credential Access, Command and Control, Exfiltration. Puis flèche Tactic → Technique → Procedure → T T P.

**Texte à dire** :

Un mot sur la grille Mitre Attack, que tu retrouveras partout. Elle décrit comment les attaquants agissent, avec un langage commun à tous les SOC. Elle a trois niveaux.

Premier niveau : les tactics, le pourquoi. Entrer dans le réseau, lancer du code, rester, voler des mots de passe, piloter la machine à distance, faire sortir des données. Attention : piloter la machine, le Command and Control qu’on appelle C deux, et l’exfiltration sont deux tactics différentes.

Deuxième niveau : les techniques, le comment. Par exemple, deviner beaucoup de mots de passe d’un coup : le brute force. Troisième niveau : les procedures, le détail concret chez un attaquant : quel outil, quelle liste, dans quel ordre.

Les trois ensemble s’appellent T T P. Détecter un T T P, c’est détecter un comportement, pas juste une adresse I P jetable. La vidéo trois détaille tout ça.

## 5:40 → 6:20 — SOC mature (corrigé mentor)

**À l'écran** : Boucle detect → learn → improve + blocs Automatiser.

**Texte à dire** :

Un SOC mature boucle : il détecte, il apprend, il améliore ses règles.

Et surtout : une partie du workflow est automatisée. Le tri des faux positifs. La qualification de l’alerte, c’est-à-dire décider si elle est sérieuse ou non. Une partie de l’investigation, comme rassembler le contexte autour d’un compte ou d’une adresse I P. C’est là que le SOAR entre en jeu. L’analyste garde les décisions difficiles.

## 6:20 → 6:40 — Takeaway

**À l'écran** : Phrase clé + CTA V2.

**Texte à dire** :

Si tu retiens une seule phrase : sans gens et sans process, le meilleur SIEM du marché ne fait qu’accélérer le bruit. Prochaine vidéo : où naît l’alerte, le SIEM.

---

## Définitions à l'écran

| Terme | Définition |
|---|---|
| **SOC** | Organisation people / process / tech |
| **SIEM** | Collecte, corrèle, alerte — ne bloque pas |
| **EDR** | Agent machine : détecte et peut agir |
| **XDR** | EDR étendu multi-sources |
| **SOAR** | Automatise la réponse (playbooks) |
| **Baseline** | Comportement normal mesuré |
| **Playbook** | Étapes écrites à l'avance, à suivre après une alerte |
| **Triage** | Tri rapide des alertes (Tier 1) |
| **Logs** | Journaux d'événements des machines |
| **RETEX** | Retour d’expérience |
| **Tactic / Technique / Procedure** | Le pourquoi / le comment / le détail concret chez l’attaquant. Les trois = T T P |

## Checklist avant envoi au relecteur

- [ ] Script relu à voix haute avec un chrono
- [ ] Slide outils + cloud / on-prem
- [ ] Slide SOC mature (automatisation)
- [ ] VO / TTS testée — voir `videos/LEXIQUE_TTS.md` (« I R », « I P » écrits en clair pour la voix de synthèse)
- [ ] Relecture forme
- [ ] Fichiers dans `videos/V1/`

_Mots dans le script : 724 ; vidéo rendue le 2026-12-15 : 5 min 05 (maximum ESGI : 8 min)._
