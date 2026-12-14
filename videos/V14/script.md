# V14 — Rapport d'incident (mini)

- **Auteur / tournage** : Victor Tassart
- **Durée cible** : 8 min
- **Tournage avant le** : 08/01/2027
- **Relu par** : Younès
- **Poly lié** : Chap.7 Rapport (`poly/06-07-tuning-triage-rapport.md`)
- **Statut** : vidéo optionnelle, hors des 13 vidéos recommandées (décision #29, en attente du mentor)
- **Message clé** : Rédiger un mini-rapport clair pour un manager.

> Texte à dire en voix off / face caméra. Rythme : environ 130 mots par minute. Les timecodes viennent de l'Excel du projet.

## 0:00 → 1:00 — Pourquoi écrire un rapport

**À l'écran** : Titre. Trois icônes : informer, garder une trace, apprendre.

**Texte à dire** :

Bonjour, c'est Victor. Tu as détecté une attaque, tu l'as investiguée. Ce n'est pas fini. Si personne ne peut lire ce que tu as trouvé, ton travail ne sert pas.

Le rapport d'incident a trois usages. Il informe le manager, qui doit décider vite. Il garde une trace : dans six mois, quelqu'un doit comprendre ce qui s'est passé. Et il permet d'apprendre, pour que cela n'arrive plus.

Un bon rapport tient sur une ou deux pages. Il est écrit pour quelqu'un qui n'est pas technique et qui n'a que deux minutes.

## 1:00 → 3:30 — La structure en 6 parties

**À l'écran** : Le template (fichier rapport_incident_template.md) avec les 6 titres. Chaque partie se surligne quand on en parle.

**Texte à dire** :

Voici la structure en six parties.

Un : le résumé. Trois ou quatre phrases en haut de la page. Que s'est-il passé, quand, quel est le niveau de gravité, et où en est-on. Si le manager ne lit que cette partie, il doit comprendre l'essentiel.

Deux : la timeline, la chronologie. Une liste d'événements avec la date et l'heure précises, dans l'ordre. Par exemple : vingt-deux heures quatorze, premier échec de connexion. Vingt-deux heures vingt-deux, alerte dans le SIEM. Utilise toujours le même fuseau horaire, et écris-le.

Trois : les IoC, les indicateurs de compromission. Ce sont les traces techniques : adresses IP, noms de compte, noms de machine, hash de fichiers. Les autres équipes peuvent les chercher chez elles.

Quatre : l'impact. Qu'est-ce qui a été touché ? Quels comptes, quelles machines, quelles données ? Et surtout : est-ce que l'attaquant a réussi ? Si tu ne sais pas encore, dis-le : impact non confirmé.

Cinq : les actions menées. Ce qui a déjà été fait : compte bloqué, mot de passe changé, machine isolée. Avec l'heure.

Six : les recommandations. Ce qu'il faut faire ensuite pour que cela n'arrive plus : activer l'authentification multifacteur, limiter les tentatives, ajouter une règle de détection. Chaque recommandation a un responsable et une date.

**Commandes à montrer** :

Pour préparer la timeline à partir des logs Windows :

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625; StartTime=(Get-Date).AddHours(-2)} |
  Sort-Object TimeCreated |
  Select-Object TimeCreated, Id, Message |
  Export-Csv .\timeline.csv -NoTypeInformation
```

## 3:30 → 6:00 — Exemple rempli (cas du cours : brute force)

**À l'écran** : Le template rempli avec l'exemple fictif, partie par partie. Les valeurs clés (heure, IP, compte) en gras.

**Texte à dire** :

Voyons un exemple rempli, à partir du cas du cours : le brute force sur le compte administrateur du lab. C'est un exemple fictif.

Résumé : entre vingt-deux heures quatorze et vingt-deux heures dix-neuf, soixante-trois échecs de connexion sur le compte adm-lab, depuis une seule adresse IP interne. Une connexion réussie à vingt-deux heures vingt. Gravité : haute. Statut : contenu.

Timeline : vingt-deux heures quatorze, premier événement 4625. Vingt-deux heures dix-neuf, soixante-troisième échec. Vingt-deux heures vingt, événement 4624, connexion réussie. Vingt-deux heures vingt-deux, alerte du SIEM. Vingt-deux heures trente, l'analyste Tier 1 escalade.

IoC : adresse IP dix point zéro point zéro point cinquante, compte adm-lab, machine SRV-LAB-01.

Impact : un compte administrateur compromis. Pas d'autre activité vue après la connexion, à confirmer.

Actions : compte désactivé à vingt-deux heures quarante, mot de passe réinitialisé, machine source isolée.

Recommandations : verrouiller le compte après cinq échecs, mettre l'authentification multifacteur sur les comptes admin, garder la règle brute force en gravité haute.

Tu vois : c'est court, clair, et chaque phrase peut être vérifiée.

## 6:00 → 7:40 — Les erreurs à éviter

**À l'écran** : Liste de 5 erreurs avec une croix rouge, puis une coche verte à côté de la bonne version.

**Texte à dire** :

Voici les erreurs à éviter.

Première erreur : écrire trop technique. Un manager ne lit pas un log brut. Mets les détails en annexe.

Deuxième erreur : mélanger les faits et les hypothèses. « Le compte a été utilisé à vingt-deux heures vingt » est un fait. « L'attaquant voulait voler des données » est une hypothèse. Écris-les séparément et dis ce qui est sûr.

Troisième erreur : oublier les heures et le fuseau horaire. Sans heure exacte, impossible de relier les événements entre eux.

Quatrième erreur : pas de recommandations, ou des recommandations vagues comme « renforcer la sécurité ». Écris une action précise, avec un responsable.

Cinquième erreur : accuser quelqu'un. Un rapport décrit des faits, pas des coupables.

Dernier conseil : relis ton rapport comme si tu étais le manager. Après deux minutes de lecture, sais-tu quoi faire ?

## 7:40 → 8:00 — Takeaway

**À l'écran** : Les 6 mots : Résumé · Timeline · IoC · Impact · Actions · Recommandations.

**Texte à dire** :

En résumé : un rapport clair a six parties : résumé, timeline, IoC, impact, actions, recommandations. Court, factuel, utile.

Le modèle est dans le dépôt. Dans la dernière vidéo, on fait la synthèse du cours. (Si le groupe garde 13 vidéos : remplacer par « Tu retrouves le modèle dans le dépôt et dans le poly, chapitre 7. »)

---

## Checklist avant envoi au relecteur

- [ ] Script relu à voix haute avec un chrono (cible : 7 min 30 à 8 min max)
- [ ] Commandes testées dans le lab avant le tournage
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] Vidéo tournée, montée, exportée en MP4
- [ ] Sous-titres SRT recalés sur la vraie voix (le SRT fourni est un brouillon)
- [ ] Relecture par un autre membre faite
- [ ] Section du poly en brouillon sous 7 jours
- [ ] Fichiers déposés dans videos/ (script + srt + mp4)

_Mots dans le script : 679 (≈ 5.2 min à 130 mots/min, recompté à la revue du 2026-12-15)._
