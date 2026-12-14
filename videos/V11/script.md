# V11 — Cas C — RDP et comptes à risque

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #11
- **Poly lié** : Chap.5 Trois cas, cas C
- **Message clé** : Un bureau à distance vers un compte sensible, hors baseline, se justifie ou s'escalade.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:50 — Le RDP, une porte d’entrée et de déplacement

**À l'écran** : Schéma : un poste, un serveur, une flèche « R D P ».

**Texte à dire** :

Troisième cas. Le RDP, Remote Desktop Protocol, c’est le bureau à distance de Windows. Légitime pour l’administration. Mais un attaquant qui a volé un mot de passe s’en sert aussi pour passer d’une machine à l’autre : c’est le mouvement latéral, technique T mille vingt et un point zéro zéro un.

## 0:50 → 2:00 — Repérer le RDP dans les logs

**À l'écran** : Événement 4624 avec LogonType 10 surligné. Puis la règle.

**Texte à dire** :

Une session RDP réussie laisse un événement quatre six deux quatre avec le LogonType dix : l’ouverture de session interactive à distance. Attention : avec la protection NLA, activée sur la plupart des serveurs récents, les échecs apparaissent souvent en LogonType trois, pas en dix. Ne bâtis pas une règle uniquement sur le dix pour les échecs.

Notre règle regarde les succès de type dix vers un compte sensible, par exemple un compte dont le nom finit par moins a d m, et dont la source n’est pas un jump host connu. Un jump host, ou bastion, c’est le serveur par lequel les administrateurs sont censés passer.

## 2:00 → 3:00 — Baseline et triage

**À l'écran** : Trois questions : compte sensible ? source connue ? heure normale ?

**Texte à dire** :

Le contexte décide. Une règle ne sait pas dire qu’une connexion à trois heures du matin est étrange : c’est à toi de le vérifier. Trois questions. Le compte est-il sensible ? La source est-elle un jump host connu ? L’heure est-elle normale pour cette personne ? Si tout est expliqué par une astreinte documentée, rien à signaler. Si l’adresse I P est inconnue et le compte sensible, tu escalades, ou au minimum tu demandes un avis. Prochaine vidéo : régler une règle trop bruyante, le tuning.

Règle du dépôt : `rules/win_rdp_sensitive.yml` (4624, LogonType 10, compte en `-adm` ou `_admin`, hors jump hosts listés).

---

## Checklist avant envoi au relecteur

- [ ] Cohérence avec exercices/03-alerte-triage (alerte 3)
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V11/`

_Mots dans le script : ~245 (≈ 1.9 min à 130 mots/min)._
