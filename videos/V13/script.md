# V13 — Triage Tier 1

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #13
- **Poly lié** : Chap.6–7 Tuning, triage, rapport
- **Message clé** : Tier 1 : décider vite, écrire pourquoi (nothing, consult ou escalate). Un SOC mature automatise une part du travail.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:40 — Le rôle du Tier 1

**À l'écran** : Une file d’alertes. Trois boutons : NOTHING, CONSULT, ESCALATE.

**Texte à dire** :

Le Tier 1 reçoit les alertes en premier. Son travail s’appelle le triage : décider vite, et écrire pourquoi. Trois décisions possibles. Nothing : rien à signaler, le bruit est expliqué. Consult : j’ai un doute, je demande un avis ou une information. Escalate : signal fort, je remonte au Tier 2 ou à l’équipe de réponse à incident.

## 0:40 → 2:00 — La fiche de triage

**À l'écran** : La fiche : faits, contexte, hypothèse attaquant, ATT&CK, décision, pourquoi, suite.

**Texte à dire** :

Pour ne pas décider au feeling, on remplit une fiche. Les faits : ce que montrent les logs. Le contexte : quelle machine, quel compte, quelle heure, est-ce normal pour cette baseline ? L’hypothèse : qu’est-ce que l’attaquant chercherait ? La technique Mitre Attack, si elle est claire. Puis la décision, la justification en trois ou cinq lignes, et ce que tu fais juste après.

Exemple : un accès à un compte d’administration depuis une adresse inconnue, en pleine nuit, sans astreinte au planning. Faits clairs, contexte anormal : escalate. La même alerte depuis un jump host connu, avec une astreinte documentée : nothing, avec la justification écrite.

## 2:00 → 3:00 — Ce que l’automatisation prend en charge

**À l'écran** : Trois blocs « Automatisé » : tri des faux positifs, qualification, collecte de contexte. Un bloc « Humain » : décisions difficiles.

**Texte à dire** :

Dans un SOC mature, une partie de ce travail est automatisée. Le tri des faux positifs connus. La qualification de l’alerte, par exemple un score de risque. Et une partie de l’investigation : l’outil rassemble déjà le contexte du compte et de l’adresse I P avant que tu ouvres l’alerte. L’analyste garde les décisions difficiles, et il écrit toujours pourquoi.

À toi de jouer : l’exercice trois te met en situation de Tier 1 pendant quarante-cinq minutes.

---

## Checklist avant envoi au relecteur

- [ ] Cohérence avec poly/06-07 et exercices/03-alerte-triage (décisions NOTHING / CONSULT / ESCALATE)
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V13/`

_Mots dans le script : ~244 (≈ 1.9 min à 130 mots/min)._
