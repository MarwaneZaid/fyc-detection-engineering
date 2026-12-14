# V5 — Logs Windows

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #5
- **Poly lié** : Chap.3 Logs Windows et Sysmon
- **Message clé** : Pas de log, pas de détection : les journaux Windows utiles, et l'audit à vérifier.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:30 — Sans logs, pas de détection

**À l'écran** : Titre. Une machine Windows et le journal Security qui s'écrit.

**Texte à dire** :

Une règle de détection ne devine rien. Elle lit des logs. Un log, c’est une ligne de journal qui dit : à telle heure, il s’est passé telle chose. Si l’événement n’est pas écrit, aucune règle ne le verra. Sur Windows, la source la plus utile pour commencer, c’est le journal Security.

## 0:30 → 1:30 — Trois événements à connaître

**À l'écran** : Tableau : 4625, 4624, 4688, avec une phrase chacun.

**Texte à dire** :

Chaque événement a un numéro, l’Event ID. Trois à retenir pour ce cours.

Quatre six deux cinq : un échec d’ouverture de session. Quelqu’un a donné un mauvais mot de passe.

Quatre six deux quatre : une ouverture de session réussie.

Quatre six huit huit : la création d’un processus, c’est-à-dire le lancement d’un programme.

Ces événements portent des champs utiles. Le compte visé, l’adresse I P de la source, et le type d’ouverture de session, qu’on appelle le LogonType. Trois veut dire connexion par le réseau. Dix veut dire bureau à distance, le R D P. Tu les retrouveras dans les règles du cours.

## 1:30 → 2:20 — Attention : l’audit doit être activé

**À l'écran** : Capture de la commande auditpol, avec une ligne « No Auditing » entourée.

**Texte à dire** :

Piège classique : Windows n’écrit pas tout par défaut. La création de processus, le quatre six huit huit, n’est en général pas activée. Même chose pour la ligne de commande du processus, qu’il faut activer à part, avec une stratégie de groupe.

Avant d’écrire la moindre règle, tu vérifies donc que l’audit est actif, avec la commande auditpol, affichée à l’écran. Une règle sur un événement jamais écrit, c’est une règle qui ne sonnera jamais.

## 2:20 → 3:00 — Takeaway

**À l'écran** : Phrase clé + CTA V6.

**Texte à dire** :

Retiens : trois événements, quatre six deux cinq, quatre six deux quatre, quatre six huit huit. Et une habitude : vérifier l’audit avant d’écrire la règle. Mais le journal Security ne voit pas tout. Dans la prochaine vidéo : Sysmon, qui voit beaucoup plus.

**Commandes à montrer** (sur une machine Windows de lab) :

```powershell
# Les 5 derniers échecs de connexion
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 5 |
  Select-Object TimeCreated, Id, Message

# Vérifier l'audit des ouvertures de session et de la création de processus (PowerShell administrateur)
auditpol /get /subcategory:"Logon"
auditpol /get /subcategory:"Process Creation"
```

Remarque : `auditpol` attend les noms de sous-catégories dans la langue de Windows. Sur un Windows en français, lister d'abord avec `auditpol /get /category:*`.

Pour mémoire (poly ch.3) : d'autres Event IDs utiles — 4732 (ajout à un groupe local), 7045 (installation d'un service, journal System, pas Security).

---

## Checklist avant envoi au relecteur

- [ ] Commandes testées sur une VM Windows de lab (la tienne uniquement)
- [ ] Valeurs de LogonType (3 réseau, 10 bureau à distance) cohérentes avec le poly ch.3
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V5/`

_Mots dans le script : ~276 (≈ 2.1 min à 130 mots/min)._
