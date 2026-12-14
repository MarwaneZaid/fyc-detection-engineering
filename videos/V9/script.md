# V9 — Cas A — Brute force (4625)

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #9
- **Poly lié** : Chap.5 Trois cas, cas A
- **Message clé** : Une rafale d'échecs 4625 puis un succès 4624 : un candidat brute force, à valider avec le contexte avant d'escalader.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:50 — L’attaque

**À l'écran** : Schéma : un attaquant, un compte, beaucoup de mots de passe.

**Texte à dire** :

Premier cas. Le brute force, technique T mille cent dix. L’attaquant essaie énormément de mots de passe sur un compte, jusqu’à tomber juste. Variante : le password spray. Là, il essaie un seul mot de passe, très courant, sur beaucoup de comptes. Dans les deux cas, chaque essai raté laisse un événement quatre six deux cinq.

## 0:50 → 2:00 — Lire un 4625, puis écrire la règle

**À l'écran** : Un événement 4625 avec les champs IpAddress, TargetUserName, Status, SubStatus surlignés. Puis la règle de corrélation.

**Texte à dire** :

Dans un événement quatre six deux cinq, trois champs comptent. L’adresse I P source. Le compte visé. Et le motif de l’échec : le SubStatus, qui distingue par exemple un mauvais mot de passe d’un compte qui n’existe pas.

Un échec isolé est normal. Notre hypothèse : au moins dix échecs depuis la même adresse I P en cinq minutes. C’est une règle de corrélation : elle compte des événements dans une fenêtre de temps.

Ce qui rend l’alerte vraiment grave : un quatre six deux quatre, une connexion réussie, de la même adresse I P juste après la rafale. Le mot de passe a peut-être été trouvé.

## 2:00 → 3:00 — Valider le contexte avant d’escalader

**À l'écran** : Checklist de triage : source connue ? compte de service ? succès après ?

**Texte à dire** :

Avant d’escalader, on vérifie le contexte. La source est-elle un scanner de vulnérabilités ou un outil d’inventaire connu ? Le compte est-il un compte de service avec un vieux mot de passe ? Y a-t-il un succès après la rafale ?

Rafale sans succès depuis une source inconnue : à surveiller. Rafale puis succès : on escalade. Dans l’exercice un, tu rejoues un quatre six deux cinq dans ton lab. Prochaine vidéo : un cas beaucoup plus discret, LSASS.

Règle du dépôt : `rules/win_bruteforce_4625.yml` (règle de base + corrélation ≥ 10 échecs / 5 min / IpAddress).  
Valeurs utiles du champ SubStatus (4625) : `0xC000006A` mauvais mot de passe pour un compte existant ; `0xC0000064` compte inexistant ; `0xC0000234` compte verrouillé.

---

## Checklist avant envoi au relecteur

- [ ] Valeurs SubStatus vérifiées dans la documentation Microsoft du 4625
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V9/`

_Mots dans le script : ~243 (≈ 1.9 min à 130 mots/min)._
