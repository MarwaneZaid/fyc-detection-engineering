# V0 — Présentation du cours

- **Auteur / tournage** : Marwane Zaid
- **Durée cible** : 6 min
- **Relu par** : à faire (Victor — forme)
- **Issue** : #11
- **Poly lié** : Intro
- **Message clé** : Trop d’alertes sans méthode : le Detection Engineering donne une méthode pour un SOC.
- **Feedback mentor** : `feedback/2026-12-mentor-videos.md`

> Texte à dire en voix off. Rythme : environ 130 mots par minute.

## 0:00 → 0:50 — Le problème : trop d’alertes

**À l'écran** : Compteur d’alertes qui monte. Titre « Trop de bruit ».

**Texte à dire** :

Dans un vrai SOC, tu ouvres la journée avec des centaines d’alertes. Une alerte, c’est un message automatique qui dit : regarde ici, il se passe peut-être quelque chose. La plupart du temps, c’est du bruit. Des faux positifs : des alertes sur un comportement tout à fait normal. Des règles trop larges. Des sources mal rangées.

Sans méthode, tu noies le signal dans le volume. L’attaquant passe. Ce cours ne vend pas un outil magique. Il enseigne une méthode : le Detection Engineering, pour concevoir des détections utiles.

## 0:50 → 1:40 — Définir le SOC

**À l'écran** : Trois blocs People / Process / Tech.

**Texte à dire** :

Le SOC, Security Operations Center, ce n’est pas un logiciel que tu installes. C’est une organisation.

Trois piliers. Les gens : analystes, ingénieurs de détection, équipe de réponse à incident. Les processus : comment on trie les alertes, comment on les remonte à un expert, comment on apprend de chaque incident. La technique : la collecte des logs, c’est-à-dire les journaux d’événements des machines, puis le SIEM, l’EDR et les tickets. On détaille tout ça dans la vidéo suivante. La technique est au service des processus, pas l’inverse.

## 1:40 → 2:20 — Définir l’alerte

**À l'écran** : Chaîne Événement → Règle → Alerte → Triage → Action.

**Texte à dire** :

Une alerte, concrètement : une règle a vu un comportement qui mérite un regard. Ce n’est ni une preuve ni une condamnation. C’est une hypothèse opérationnelle.

Le cycle : un événement arrive dans les logs, une règle correspond, une alerte part, le Tier 1 la trie, puis une action. Le Tier 1, c’est le premier niveau d’analystes : celui qui reçoit les alertes en premier. Retiens cette chaîne.

## 2:20 → 3:00 — Logs et SIEM

**À l'écran** : Sources de logs, puis pipeline SIEM simplifié.

**Texte à dire** :

Premier bloc du SOC : les logs. Windows, pare-feu, identité, EDR. Pas de sources utiles centralisées, rien à détecter.

Le SIEM rassemble les logs au même endroit, les range dans un format commun, et les met en relation pour repérer ce qui est suspect. Ce cours t’apprend à concevoir les détections qui le font travailler. Le SIEM est le support. La méthode est le sujet.

## 3:00 → 4:20 — MITRE ATT&CK (corrigé mentor)

**À l'écran** : Six tactics, chacune dans son propre bloc : Initial Access, Execution, Persistence, Credential Access, Command and Control, Exfiltration. Puis flèche Tactic → Technique → Procedure → TTP, avec un seul fil rouge : voler des mots de passe.

**Texte à dire** :

Mitre Attack est une grande grille qui décrit comment les attaquants agissent. Elle donne un langage commun à tous les SOC. Elle a trois niveaux.

Premier niveau : les tactics. Une tactic, c’est le pourquoi : le but de l’attaquant à une étape. Par exemple : entrer dans le réseau, c’est l’accès initial. Lancer du code, c’est l’exécution. Voler des mots de passe, c’est l’accès aux identifiants.

Attention : Command and Control, qu’on appelle C deux, et l’exfiltration sont deux tactics différentes. Le C deux, c’est piloter la machine à distance. L’exfiltration, c’est faire sortir des données.

Deuxième niveau : les techniques. Une technique, c’est le comment. Pour voler des mots de passe : en deviner beaucoup d’un coup, ça s’appelle le brute force.

Troisième niveau : les procedures. La procedure, c’est le détail concret chez un attaquant : quel outil, quelle liste de mots de passe, dans quel ordre.

Quand on met les trois ensemble, on parle de T T P : tactics, techniques et procedures. Détecter un T T P, c’est détecter un comportement, pas juste une adresse I P jetable. On en reparle en détail dans la vidéo trois.

## 4:20 → 5:00 — Règles, méthode, trois cas

**À l'écran** : Hypothèse → règle ; grille 8 étapes ; trois cas 4625 / LSASS / RDP.

**Texte à dire** :

Une règle, c’est une hypothèse testable sur un comportement. Exemple : beaucoup d’échecs de connexion, l’événement Windows quatre six deux cinq, puis un succès, l’événement quatre six deux quatre. C’est un candidat brute force.

La méthode Detection Engineering suit huit étapes : technique, hypothèse, logs, règle, simulation, vérification, faux positifs, procédure opérationnelle.

On applique la même grille sur trois cas Windows : le brute force, l’accès à LSASS, le processus Windows qui garde les mots de passe en mémoire, et le RDP, c’est-à-dire le bureau à distance, vers un compte sensible.

## 5:00 → 5:40 — Triage et SOC mature (corrigé mentor)

**À l'écran** : NOTHING / CONSULT / ESCALATE. Puis trois blocs « Automatisé » : tri des faux positifs, qualification de l'alerte, collecte de contexte pour l'investigation. Un bloc « Humain » : décisions difficiles.

**Texte à dire** :

Le Tier 1 décide : nothing, c’est-à-dire rien à signaler, consult, c’est-à-dire j’ai un doute, je demande de l’aide, ou escalate, c’est-à-dire je remonte à un expert. Avec une justification écrite.

Puis la boucle : investiguer, répondre, améliorer les règles.

Un SOC mature, ce n’est pas seulement des humains qui cliquent toute la journée. Une partie du workflow est automatisée : le tri des faux positifs, la qualification de l’alerte, et une partie de l’investigation, comme rassembler le contexte autour d’un compte ou d’une adresse I P. L’analyste garde les décisions difficiles.

## 5:40 → 6:00 — Takeaway

**À l'écran** : Méthode · Lab · Procédure. CTA V1.

**Texte à dire** :

Tu repartiras avec une méthode, un lab, et une procédure. Dans la prochaine vidéo : le SOC en détail.

---

## Checklist avant envoi au relecteur

- [ ] Script relu à voix haute avec un chrono
- [ ] Slide ATT&CK : 6 tactics dont Credential Access ; C2 ≠ Exfiltration (blocs séparés)
- [ ] TTP expliqué après tactics / techniques / procedures
- [ ] SOC mature = automatisation du workflow
- [ ] VO / TTS testée (prononciation) — voir `videos/LEXIQUE_TTS.md` (« C deux », « T T P », « I P » sont écrits tels quels pour la voix de synthèse ; les sous-titres et l'écran gardent C2 / TTP / IP)
- [ ] Relecture Victor (forme)
- [ ] Fichiers dans `videos/V0/`

_Mots dans le script : 704 (≈ 5.4 min à 130 mots/min, recompté à la revue du 2026-12-15)._
