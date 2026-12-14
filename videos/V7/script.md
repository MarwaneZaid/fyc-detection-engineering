# V7 — Méthode Detection Engineering

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #7
- **Poly lié** : Chap.4 Méthode et règles
- **Message clé** : Huit étapes, toujours dans le même ordre, de la technique à la procédure de triage.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:30 — Pourquoi une méthode

**À l'écran** : Titre. Une pile de règles non testées, barrée.

**Texte à dire** :

Écrire une règle au hasard, c’est facile. Écrire une règle qui sonne au bon moment, et seulement à ce moment-là, demande une méthode. C’est ça, le Detection Engineering : concevoir une détection comme on conçoit un logiciel, avec des tests.

## 0:30 → 2:20 — Les huit étapes

**À l'écran** : Frise de huit étapes numérotées. Un fil rouge : le brute force.

**Texte à dire** :

Huit étapes, toujours dans cet ordre. Je prends un fil rouge : le brute force.

Un : choisir la technique. Brute force, T mille cent dix.

Deux : formuler l’hypothèse. Si une même adresse I P enchaîne des échecs de connexion, c’est peut-être quelqu’un qui devine un mot de passe.

Trois : identifier les logs nécessaires. Ici, l’événement quatre six deux cinq de Windows.

Quatre : écrire la règle, avec une logique claire et un seuil explicite. Par exemple dix échecs en cinq minutes.

Cinq : simuler l’attaque, dans notre lab. Jamais sur un système qui n’est pas le tien.

Six : vérifier que la règle sonne.

Sept : traiter les faux positifs. Un compte de service qui se trompe de mot de passe toutes les nuits, par exemple.

Huit : écrire la procédure de triage. Qui regarde l’alerte, quoi vérifier, quand escalader. Ce document s’appelle une SOP, Standard Operating Procedure, procédure opérationnelle standard.

## 2:20 → 3:00 — Takeaway

**À l'écran** : Les huit mots + CTA V8.

**Texte à dire** :

Technique, hypothèse, logs, règle, simulation, vérification, faux positifs, procédure. Si tu sautes une étape, tu le paieras en fausses alertes ou en attaques ratées. Dans la prochaine vidéo : l’étape quatre, écrire la règle.

---

## Checklist avant envoi au relecteur

- [ ] Les huit étapes sont identiques à poly/04-methode-regles.md
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V7/`

_Mots dans le script : ~228 (≈ 1.8 min à 130 mots/min)._
