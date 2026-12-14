# V4 — Kill Chain et Pyramid of Pain

- **Auteur / tournage** : Victor Tassart
- **Durée cible** : 8 min
- **Tournage avant le** : 14/12/2026
- **Relu par** : Younès
- **Poly lié** : Chap.2 Kill Chain / PoP
- **Message clé** : Détecter un TTP vaut mieux que bloquer une IP jetable.

> Texte à dire en voix off / face caméra. Rythme : environ 130 mots par minute. Les timecodes viennent de l'Excel du projet.

## 0:00 → 1:00 — Deux grilles pour prioriser

**À l'écran** : Titre. Deux cartes qui apparaissent : « Kill Chain » et « Pyramid of Pain ».

**Texte à dire** :

Bonjour, c'est Victor. Dans cette vidéo, on voit deux grilles pour décider quoi détecter en priorité.

Un SOC reçoit énormément d'alertes. On ne peut pas tout traiter avec la même énergie. Il faut des repères.

Première grille : la Kill Chain. Elle décrit les étapes d'une attaque, dans l'ordre.

Deuxième grille : la Pyramid of Pain, la pyramide de la douleur. Elle dit quelles détections font vraiment mal à l'attaquant.

Avec les deux ensemble, on sait où regarder et quoi viser. Allons-y.

## 1:00 → 3:00 — La Kill Chain en 7 étapes

**À l'écran** : Schéma des 7 étapes en ligne, avec une icône par étape. Chaque étape s'allume quand on en parle.

**Texte à dire** :

La Kill Chain a été créée par Lockheed Martin. Elle découpe une attaque en sept étapes. C'est comme un cambriolage : il faut préparer, entrer, s'installer, puis voler.

Étape un : reconnaissance. L'attaquant se renseigne. Il cherche des adresses e-mail, les technologies utilisées, les failles.

Étape deux : armement. Il prépare son outil, par exemple un document piégé ou un programme malveillant.

Étape trois : livraison. Il envoie l'outil à la victime : un e-mail de phishing, un site infecté, une clé USB.

Étape quatre : exploitation. Le code s'exécute grâce à une faille ou à une erreur de l'utilisateur.

Étape cinq : installation. L'attaquant s'installe de façon durable : un service, une tâche planifiée, une clé de registre.

Étape six : commande et contrôle, ou C2. La machine infectée parle avec le serveur de l'attaquant, qui la pilote à distance.

Étape sept : actions sur l'objectif. Il vole des données, chiffre les fichiers, ou se déplace vers l'Active Directory, l'annuaire central des comptes et des machines Windows de l'entreprise, pour prendre le contrôle du domaine.

Sept étapes : reconnaissance, armement, livraison, exploitation, installation, C2, objectif.

## 3:00 → 4:00 — Où agir : coût et efficacité

**À l'écran** : Même schéma, avec les étapes 1 et 2 grisées (« hors de chez nous ») et les étapes 3 à 7 en couleur avec un exemple d'Event ID (7045 : journal System ; Sysmon 3 : journal Sysmon).

**Texte à dire** :

Maintenant, la question utile : où agir ? Le principe est simple. Plus on coupe tôt, moins l'attaquant a avancé.

Mais les premières étapes se passent en dehors de chez nous. On ne voit pas la reconnaissance faite sur internet.

Pour un SOC, les étapes où l'on a des logs sont surtout : livraison, exploitation, installation, C2 et actions sur l'objectif.

Exemple Windows : l'installation crée un service, événement 7045, dans le journal System. Le C2 crée des connexions réseau vers l'extérieur, Sysmon événement 3. Sysmon est un outil de journalisation Windows qu'on verra en détail dans deux vidéos.

Le but est d'avoir une détection à plusieurs étapes. Si on rate l'une, on attrape la suivante.

## 4:00 → 6:00 — La Pyramid of Pain

**À l'écran** : Pyramide à 6 niveaux, de bas en haut : Hash, IP, Domaines, Artefacts réseau/hôte, Outils, TTP. Avec les mots Trivial → Difficile à gauche. Puis le terminal pour la démo du hash.

**Texte à dire** :

Deuxième grille : la Pyramid of Pain, créée par David Bianco. Elle classe les indicateurs que l'on peut détecter, selon la difficulté pour l'attaquant de les changer. Il y a six niveaux.

En bas : les hash, les empreintes de fichiers. Les changer est trivial. Je te montre : je calcule le hash d'un fichier, j'ajoute une lettre, je recalcule. Le hash est complètement différent.

Ensuite : les adresses IP. C'est facile, il loue un autre serveur.

Ensuite : les noms de domaine. C'est simple, mais ça coûte un peu d'argent et de temps.

Au milieu : les artefacts réseau et système. Par exemple une clé de registre particulière ou un en-tête réseau inhabituel. Là, ça devient gênant pour l'attaquant.

Plus haut : les outils. Si on détecte l'outil lui-même, il doit en trouver ou en écrire un autre. C'est difficile.

Tout en haut : les TTP, les tactics, techniques et procedures vues dans la vidéo précédente. C'est la façon de faire de l'attaquant. Changer son comportement, c'est très dur et ça demande beaucoup de travail.

Retiens : en bas, c'est facile à détecter mais facile à contourner. En haut, c'est plus dur à détecter, mais ça fait vraiment mal à l'attaquant.

**Commandes à montrer** :

```powershell
"test" | Out-File .\test.txt
Get-FileHash .\test.txt -Algorithm SHA256
Add-Content .\test.txt "a"
Get-FileHash .\test.txt -Algorithm SHA256
```

## 6:00 → 7:30 — Pourquoi le cours vise le comportement (TTP)

**À l'écran** : Deux colonnes : « Bloquer une IP » (l'attaquant change de serveur) contre « Détecter le brute force T1110 » (la règle marche toujours). Puis la pyramide avec une flèche vers le haut.

**Texte à dire** :

Alors, pourquoi ce cours vise le comportement et pas seulement les adresses IP ? Prenons un exemple.

Tu bloques l'adresse IP d'un attaquant. Il change de serveur en dix minutes. Tu as perdu du temps.

Maintenant, tu détectes la technique : trop d'échecs de connexion suivis d'une réussite. C'est le brute force, la technique T1110 de MITRE ATT&CK. Peu importe l'IP, le pays ou l'outil : le comportement reste le même, et ta règle fonctionne encore.

Autre exemple : l'accès à la mémoire du processus lsass.exe, pour voler des mots de passe. Même si l'outil change, l'accès, lui, reste visible.

Bien sûr, on ne jette pas les IP et les hash. Ils sont rapides à mettre en place. On les garde comme complément. Mais notre effort principal va vers le haut de la pyramide.

## 7:30 → 8:00 — Takeaway

**À l'écran** : Phrase à l'écran : « Détecter un TTP > bloquer une IP jetable ».

**Texte à dire** :

En résumé : la Kill Chain nous dit où est l'attaquant dans son parcours. La Pyramid of Pain nous dit quoi détecter pour lui compliquer la vie.

Détecter un comportement vaut mieux que bloquer une IP jetable. Dans la prochaine vidéo : les logs Windows.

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

_Mots dans le script : 765 (≈ 5.9 min à 130 mots/min, recompté à la revue du 2026-12-15)._
