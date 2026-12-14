# V10 — Cas B — Accès à LSASS

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #10
- **Poly lié** : Chap.5 Trois cas, cas B
- **Message clé** : Lire la mémoire de LSASS, c'est souvent du vol d'identifiants : signal fort sauf outil légitime listé.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:50 — Ce qu’est LSASS

**À l'écran** : Schéma : Windows, processus lsass.exe, identifiants en mémoire.

**Texte à dire** :

Deuxième cas. LSASS, c’est le processus Windows qui gère les ouvertures de session : lsass point exe. Pour que tu n’aies pas à retaper ton mot de passe à chaque fichier, il garde des secrets d’authentification en mémoire. Un attaquant qui lit cette mémoire peut les voler et s’en servir ailleurs dans le réseau. C’est la technique T mille trois point zéro zéro un, OS Credential Dumping, version LSASS. Des outils connus font ça, comme Mimikatz, ou des outils d’administration détournés, comme ProcDump.

## 0:50 → 2:10 — Voir l’accès : Sysmon dix

**À l'écran** : Événement Sysmon 10 avec SourceImage, TargetImage, GrantedAccess surlignés. Puis la règle.

**Texte à dire** :

Ce vol laisse une trace, si Sysmon est bien configuré : l’événement dix. Trois champs. SourceImage : qui accède. TargetImage : ici lsass point exe. Et GrantedAccess : les droits demandés. Ce nombre en hexadécimal dit si le programme demande seulement à regarder, ou à lire la mémoire. Les valeurs zéro x mille dix, zéro x mille quatre cent dix, ou zéro x un f f f f f f, sont typiques des outils de dump.

Notre règle cherche tout accès à lsass avec ces droits, sauf une liste courte de processus normaux, comme l’antivirus.

## 2:10 → 3:00 — Triage et prévention

**À l'écran** : Arbre de décision : source connue ? outil d’admin en maintenance ? sinon escalate.

**Texte à dire** :

Au triage, c’est un signal fort. Un PowerShell lancé par un utilisateur standard qui ouvre LSASS : on escalade. Les exceptions sont rares et documentées, par exemple un outil de support en maintenance, avec un ticket.

Côté prévention, Windows propose la protection de LSASS et Credential Guard, qui rendent le vol plus difficile. Mais on détecte quand même : une protection peut être contournée. Prochaine vidéo : le cas trois, le bureau à distance.

Règle du dépôt : `rules/win_lsass_access.yml` (prérequis : Sysmon configuré pour l'Event ID 10 sur lsass.exe — voir V6).  
**Lab uniquement** : ne tester une simulation de dump que sur une VM de lab dont on est propriétaire.

---

## Checklist avant envoi au relecteur

- [ ] Simulation testée sur VM de lab (tooling à documenter dans le lab, #36)
- [ ] Allowlist (MsMpEng, csrss, wininit) vérifiée sur la baseline du lab
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V10/`

_Mots dans le script : ~252 (≈ 1.9 min à 130 mots/min)._
