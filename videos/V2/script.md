# V2 — Le SIEM : collecter, corréler, alerter

- **Auteur / tournage** : Victor Tassart
- **Durée cible** : 8 min
- **Tournage avant le** : 10/12/2026
- **Relu par** : Jacques
- **Poly lié** : Chap.1 SIEM
- **Message clé** : Un SIEM transforme des logs en alertes actionnables.

> Texte à dire en voix off / face caméra. Rythme : environ 130 mots par minute. Les timecodes viennent de l'Excel du projet.

## 0:00 → 1:00 — Pourquoi des logs dispersés ne suffisent pas

**À l'écran** : Titre de la vidéo, puis schéma : serveurs, postes et pare-feu qui écrivent chacun leurs logs.

**Texte à dire** :

Bonjour, je suis Victor. Dans cette vidéo, on parle du SIEM.

Imagine un réseau d'entreprise. Il y a des dizaines de serveurs Windows, des pare-feu, des postes de travail. Chacun écrit ses propres logs, dans son coin.

Maintenant, une attaque arrive. Pour comprendre ce qui se passe, l'analyste doit ouvrir les logs machine par machine. Ça prend des heures. Et pendant ce temps, l'attaquant continue.

Il y a un deuxième problème : un seul log ne dit presque rien. Un échec de connexion, c'est normal. Mais mille échecs en une minute sur dix machines, ça ne l'est plus. Pour le voir, il faut tout regarder ensemble. C'est le rôle du SIEM.

## 1:00 → 2:00 — Définition du SIEM

**À l'écran** : Texte : SIEM = Security Information and Event Management, puis 3 icônes : collecter, normaliser, alerter.

**Texte à dire** :

SIEM veut dire Security Information and Event Management. En français : gestion des informations et des événements de sécurité.

Simplement, c'est un outil qui fait trois choses.

Un : il collecte les logs de toutes les machines au même endroit.

Deux : il les range dans un format commun, pour pouvoir les comparer.

Trois : il applique des règles de détection et il lève une alerte quand quelque chose est suspect.

Retiens cette phrase : un SIEM ne protège pas. Il ne bloque rien. Il donne de la visibilité. Sans bonnes règles, ce n'est qu'une grosse base de données.

## 2:00 → 4:00 — Le pipeline : collecter, parser, enrichir, corréler, alerter

**À l'écran** : Schéma du pipeline SIEM en 5 blocs. Un bloc s'allume à chaque étape.

**Texte à dire** :

Voyons comment ça marche. C'est un pipeline en cinq temps.

Étape un : collecter. Un agent installé sur la machine envoie les logs au SIEM. Dans notre lab, c'est l'agent Wazuh sur Windows. On peut aussi recevoir des logs par syslog, un protocole standard d'envoi de journaux, ou par API.

Étape deux : parser. Un log brut, c'est du texte ou du XML. Le SIEM le découpe en champs : le nom du compte, l'adresse IP source, le numéro d'événement, l'heure. Grâce à ça, on peut chercher et comparer.

Étape trois : enrichir. Le SIEM ajoute du contexte. Par exemple : ce compte est-il un administrateur ? Quelle technique MITRE ATT&CK correspond à cet événement ?

Étape quatre : corréler. C'est le cœur du SIEM. Une règle regarde plusieurs événements ensemble. Par exemple : cinq échecs de connexion, puis une réussite, en moins de cinq minutes, depuis la même adresse IP.

Étape cinq : alerter. Si la règle correspond, le SIEM crée une alerte avec un niveau de gravité. L'analyste la voit dans son tableau de bord.

Je répète : collecter, parser, enrichir, corréler, alerter. Cinq mots à retenir.

## 4:00 → 5:30 — Exemple : l'événement Windows 4625 devient une alerte

**À l'écran** : Event Viewer avec un événement 4625, puis la commande PowerShell, puis l'alerte dans le tableau de bord du lab (sans spoiler de l'exercice).

**Texte à dire** :

Prenons un exemple concret : l'événement Windows 4625. Il veut dire : l'ouverture de session a échoué. Quelqu'un a tapé un mauvais mot de passe.

Tout seul, cet événement n'est pas grave. Ça arrive tous les jours.

Sur une machine Windows, tu peux les voir avec cette commande PowerShell. Elle est affichée à l'écran. Elle lit le journal Security et filtre sur l'identifiant 4625.

Dans le SIEM, voilà ce qui se passe. L'agent envoie les événements. Le SIEM lit les champs : le compte visé, l'adresse IP source, le type d'ouverture de session. Puis la règle compte les échecs.

Un échec : rien. Dix échecs en cinq minutes, depuis la même adresse I P : c'est une alerte. Et si un 4624, une connexion réussie, arrive juste après, c'est encore plus grave. Le mot de passe a peut-être été trouvé.

Voilà la différence entre un log et une alerte. Le log dit ce qui s'est passé. L'alerte dit : regarde ici, c'est important.

**Commandes à montrer** :

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 5 |
  Select-Object TimeCreated, Id, Message
```

## 5:30 → 6:30 — TTD, TTR et qualité des règles

**À l'écran** : Frise : début de l'attaque → alerte (TTD) → action (TTR). Puis deux bulles : « règle trop sensible » et « règle trop faible ».

**Texte à dire** :

Pour mesurer un SIEM, on utilise deux indicateurs.

TTD : time to detect, le temps pour détecter. En pratique, on parle souvent de moyennes : MTTD et MTTR. C'est le temps entre le début de l'attaque et l'alerte.

TTR : time to respond, le temps pour répondre. C'est le temps entre l'alerte et l'action.

Plus ces deux temps sont courts, mieux c'est.

Mais attention : la qualité des règles compte autant que la vitesse. Une règle trop sensible crée des centaines de fausses alertes. L'analyste est noyé et il rate la vraie. Une règle trop faible ne voit rien.

On en reparlera dans la vidéo sur le tuning.

## 6:30 → 7:30 — Wazuh ou Elastic : le choix du lab

**À l'écran** : Deux logos côte à côte avec 3 points chacun, puis le terminal avec les commandes de lancement de Wazuh.

**Texte à dire** :

Pour le lab, on a choisi Wazuh. Pourquoi ?

Wazuh est gratuit, open source, et il se lance facilement avec Docker. Il contient déjà l'agent, le moteur de règles et le tableau de bord.

Elastic Security est très puissant aussi, et très présent en entreprise. Mais il est plus lourd à installer et à faire tourner sur un ordinateur d'étudiant. On le cite dans le cours comme alternative, pas comme lab.

Pour lancer Wazuh en local, les commandes sont à l'écran. Tu les retrouveras dans le dépôt.

Le but du cours n'est pas l'outil. Les idées sont les mêmes partout : collecter, parser, corréler, alerter.

**Commandes à montrer** :

```bash
# Linux / WSL2 uniquement : l'indexer exige cette valeur
sudo sysctl -w vm.max_map_count=262144
git clone --depth 1 -b v4.9.0 https://github.com/wazuh/wazuh-docker.git
cd wazuh-docker/single-node
docker compose -f generate-indexer-certs.yml run --rm generator
docker compose up -d
docker compose ps
```

> Version figée : tag `v4.9.0` (le dépôt wazuh-docker sans tag suit la dernière version, qui peut différer). Les identifiants par défaut sont dans le README de wazuh-docker : ne pas les montrer à l'écran. Procédure détaillée : `docker/README.md` (option A). Testé le 2026-12-15 sur Mac Apple Silicon (8 Go) : environ 4 minutes jusqu'à l'API en 401 et au dashboard en 302. À reconfirmer par Jacques (#36) : le lab final de Jacques fait foi.

## 7:30 → 8:00 — Takeaway

**À l'écran** : Une seule phrase à l'écran : « Logs → alertes actionnables » + les 5 mots du pipeline.

**Texte à dire** :

Pour résumer : un SIEM transforme des logs dispersés en alertes utilisables. Cinq étapes : collecter, parser, enrichir, corréler, alerter.

Dans la prochaine vidéo, on voit MITRE ATT&CK, la grille qui décrit comment agissent les attaquants. À bientôt.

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

_Mots dans le script : 813 (≈ 6.3 min à 130 mots/min, recompté à la revue du 2026-12-15)._
