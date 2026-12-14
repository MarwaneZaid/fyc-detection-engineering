# V3 — MITRE ATT&CK

- **Auteur / tournage** : Marwane Zaid (carte Labs / Jacques peut reprendre la forme)
- **Durée cible** : 6 min
- **Relu par** : à faire
- **Issue** : #3
- **Poly lié** : Chap.2 ATT&CK
- **Message clé** : ATT&CK = tactics puis techniques puis procedures ; C2 ≠ Exfiltration ; ensuite seulement TTP.
- **Feedback mentor** : `feedback/2026-12-mentor-videos.md`

> Texte à dire en voix off. Rythme : environ 130 mots par minute.

## 0:00 → 0:50 — Pourquoi ATT&CK

**À l'écran** : Titre Mitre Attack. Icône « langage commun ».

**Texte à dire** :

Dans un SOC, tout le monde doit parler le même langage. Sinon, une alerte veut dire une chose pour le Tier 1 et autre chose pour l’ingénieur de détection.

Mitre Attack donne ce langage commun. Ce n’est pas une liste de virus. C’est une grille pour décrire le comportement des attaquants, de façon stable, même si l’outil ou l’adresse I P change.

Cette grille a trois niveaux, qu’on va voir dans l’ordre : les tactics, les techniques, les procedures.

## 0:50 → 2:20 — D’abord les tactics

**À l'écran** : Six blocs séparés, un par tactic : Initial Access · Execution · Persistence · Credential Access · Command and Control · Exfiltration.

**Texte à dire** :

On commence par les tactics. Une tactic, c’est le pourquoi : l’objectif de l’attaquant à cette étape.

Exemples. Initial Access, l’accès initial : entrer. Execution : faire tourner du code. Persistence : rester, même après un redémarrage. Credential Access, l’accès aux identifiants : voler des mots de passe. C’est la tactic de nos deux premiers cas de cours, le brute force et LSASS. Le troisième, le bureau à distance, relève d’une autre tactic, Lateral Movement : le mouvement d’une machine à l’autre.

Attention à une confusion fréquente. Command and Control, qu’on écrit C2 et qu’on prononce C deux : la machine infectée parle avec le serveur de l’attaquant, qui la pilote à distance. Exfiltration : faire sortir des données de l’entreprise.

Ce sont deux tactics différentes. Pas le même bloc. Sur l’image, elles sont séparées.

Il existe d’autres tactics dans la matrice Attack. Ici on en montre six pour lire l’attaque comme une histoire.

## 2:20 → 3:20 — Ensuite les techniques

**À l'écran** : Tactic → Technique. Deux exemples sous Credential Access : T1110 Brute Force ; T1003 OS Credential Dumping, avec sa sous-technique T1003.001 LSASS Memory.

**Texte à dire** :

Ensuite, les techniques. Une technique, c’est le comment. Pas un hash de fichier. Un comportement qu’on peut chercher dans les logs et retester. Chaque technique a un numéro, qui commence par T.

Exemple, sous la tactic Credential Access : trop d’échecs de connexion puis un succès. C’est le brute force, la technique T mille cent dix.

Autre exemple, sous la même tactic : lire la mémoire de LSASS, le processus Windows qui garde les mots de passe en mémoire, pour les voler. C’est la technique T mille trois, qui s’appelle OS Credential Dumping. Certaines techniques ont des sous-techniques : T mille trois point zéro zéro un, c’est précisément LSASS.

La technique reste utile même si l’adresse I P ou l’outil change. C’est pour ça que le Detection Engineering vise le comportement.

## 3:20 → 4:10 — Puis les procedures, puis le TTP

**À l'écran** : Technique → Procedure (exemple acteur). Puis sigle TTP qui apparaît en dernier.

**Texte à dire** :

La procedure, c’est le concret chez un acteur : quel outil, quelle commande, dans quel ordre. Par exemple, pour le brute force : quel logiciel, quelle liste de mots de passe, sur quels comptes.

Maintenant seulement, on peut utiliser le sigle T T P : tactics, techniques et procedures. Il désigne ces trois niveaux ensemble : le pourquoi, le comment, et le détail concret d’une attaque.

## 4:10 → 5:10 — Lier une alerte à Attack

**À l'écran** : Alerte SIEM → map → technique Attack + liste FP.

**Texte à dire** :

Avant d’écrire une règle, on mappe. Quelle alerte ? Quels logs ? Quelle technique Attack ? Quels faux positifs connus ?

Exemple : alerte PowerShell encodé plus connexion réseau suspecte. On peut pointer une technique d’exécution PowerShell, T mille cinquante-neuf point zéro zéro un, et une technique de C deux sur un protocole applicatif courant, T mille soixante et onze. Deux mappings possibles, deux tests différents.

Sans ce lien, tu empiles des règles sans couverture claire.

## 5:10 → 5:50 — Takeaway

**À l'écran** : Tactics → Techniques → Procedures → TTP. CTA V4.

**Texte à dire** :

Retiens l’ordre. D’abord les tactics, le pourquoi — et C deux n’est pas l’exfiltration. Ensuite les techniques, le comment. Ensuite les procedures, le détail concret. Puis le mot T T P.

Prochaine vidéo : Kill Chain et Pyramid of Pain, pour prioriser ce qu’on détecte.

---

## Checklist avant envoi au relecteur

- [ ] Script relu à voix haute avec un chrono
- [ ] Slide : 6 tactics, C2 et Exfiltration dans des blocs séparés ; Credential Access présent (les exemples T1110 / T1003 en dépendent)
- [ ] TTP introduit après les trois notions
- [ ] Exemple de mapping alerte ↔ technique
- [ ] VO / TTS testée — voir `videos/LEXIQUE_TTS.md` (numéros T écrits en toutes lettres pour la voix de synthèse ; à l'écran : T1110, T1003, T1003.001, T1059.001, T1071)
- [ ] Relecture forme
- [ ] Fichiers dans `videos/V3/`

_Mots dans le script : 526 (≈ 4.0 min à 130 mots/min, recompté à la revue du 2026-12-15)._
