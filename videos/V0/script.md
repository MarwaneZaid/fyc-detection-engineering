# V0 — Présentation du cours et de l'équipe

- **Auteur / tournage** : Marwane Zaid
- **Durée cible** : 2 min 30 à 2 min 50 (maximum 3 min, consigne ESGI)
- **Relu par** : à faire (Victor — forme)
- **Issue** : #11
- **Poly lié** : Intro
- **Message clé** : Trop d’alertes sans méthode : on présente l'équipe, le problème, et le parcours théorie → méthode → labs → triage.
- **Feedback mentor** : feedback/2026-12-mentor-videos.md
- **Statut** : réécrit le 2026-12-15 pour tenir en 3 min maximum. Le détail de MITRE ATT&CK (6 tactics, tactic → technique → procedure → T T P) est passé dans V1.

> Texte à dire en voix off. Rythme réel de la voix de synthèse : environ 140 mots par minute. Sigles écrits pour la voix : voir videos/LEXIQUE_TTS.md.

## 0:00 → 0:45 — Le problème : trop d’alertes

**À l'écran** : Compteur d’alertes qui monte. Titre « Trop de bruit ».

**Texte à dire** :

Dans un vrai SOC, tu ouvres la journée avec des centaines d’alertes. Une alerte, c’est un message automatique qui dit : regarde ici, il se passe peut-être quelque chose. La plupart du temps, c’est du bruit : des faux positifs, c’est-à-dire des alertes sur un comportement tout à fait normal.

Imagine un analyste qui doit en traiter des centaines : il ne peut pas tout lire. Il en ignore, ou il choisit au hasard. Dans les deux cas, une vraie attaque peut passer.

Le SOC, Security Operations Center, c’est l’équipe et les outils qui surveillent une entreprise. Son vrai problème, ce n’est pas le manque d’alertes. C’est le manque de méthode.

## 0:45 → 1:20 — L'équipe

**À l'écran** : Quatre cartes : Marwane (pilotage), Victor (forme), Younès (poly), Jacques (labs).

**Texte à dire** :

Ce cours, on le construit à quatre, dans le cadre de la promo ESGI. Moi, c’est Marwane : je pilote le projet. Victor s’occupe de la forme : les vidéos et leur rendu. Younès écrit le poly, le support de cours. Et Jacques monte les labs, les environnements où tu t’entraînes. Chacun répond d’un domaine, mais on avance et on valide ensemble.

## 1:20 → 1:50 — Notre réponse : le Detection Engineering

**À l'écran** : Quatre cases : hypothèse, données, logique, validation.

**Texte à dire** :

Notre réponse s’appelle le Detection Engineering : concevoir des détections utiles, testées, avec une méthode. Une règle de détection, c’est une hypothèse testable sur un comportement. Par exemple : beaucoup d’échecs de connexion, puis un succès, c’est peut-être un brute force. Ce cours ne vend pas un outil magique. Il t’apprend une façon de travailler.

## 1:50 → 2:40 — Le parcours

**À l'écran** : Quatre étapes en ligne : Théorie → Méthode → Labs → Triage.

**Texte à dire** :

Le parcours suit quatre étapes. D’abord la théorie : ce qu’est un SOC, le SIEM, la grille Mitre Attack, les logs Windows. Ensuite la méthode : huit étapes pour passer d’une idée d’attaque à une règle, écrite en Sigma. Puis les labs : sur un SIEM Wazuh dans Docker, on applique la méthode à trois cas Windows, le brute force, le vol de mots de passe en mémoire, et le R D P, le bureau à distance. Enfin le triage : le Tier 1, le premier niveau d’analystes, décide si une alerte est du bruit ou une vraie attaque, et on apprend à régler les règles trop bruyantes.

Trois exercices et un examen te permettent de vérifier ce que tu as retenu.

Chaque vidéo est sous-titrée et dure moins de huit minutes.

## 2:40 → 2:55 — Takeaway

**À l'écran** : Théorie · Méthode · Labs · Triage. CTA V1.

**Texte à dire** :

Tu repartiras avec une méthode, un lab, et un réflexe de triage. Installe-toi, et on commence. Dans la prochaine vidéo : le SOC en détail.

---

## Checklist avant envoi au relecteur

- [ ] Script relu à voix haute avec un chrono (3 min maximum)
- [ ] Prénoms et rôles confirmés par chacun (Victor et Jacques : confirmation sur #30)
- [ ] Parcours théorie → méthode → labs → triage à l'écran
- [ ] VO / TTS testée (prononciation) — voir videos/LEXIQUE_TTS.md
- [ ] Sous-titres
- [ ] Relecture Victor (forme)
- [ ] Fichiers dans videos/V0/
