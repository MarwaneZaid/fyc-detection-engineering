# Tableau de bord du lab

Une page locale pour faire les 14 quiz (V1 à V14, 62 questions) et les 3 missions, étape par étape.

## Lancer

Depuis la racine du dépôt :

```bash
cd dashboard && python3 -m http.server 8765 --bind 127.0.0.1
```

Puis ouvre <http://127.0.0.1:8765>. `Ctrl+C` arrête le serveur.

Il faut Python 3 et un navigateur récent. Rien à installer, et la page marche hors ligne. N'ouvre pas `index.html` en double-cliquant : le navigateur bloquerait le chargement des données.

`--bind 127.0.0.1` garde le serveur sur ta machine. Sans cette option, il serait visible depuis tout ton réseau local, wifi public compris.

> **Outil d'entraînement, pas un examen noté.** Toutes les réponses sont lisibles dans `data/`. Pour évaluer, utilise l'examen (`exam/`) ou le quiz Moodle.

## Ce que tu peux y faire

- **Quiz** : une question à la fois. La correction s'affiche après ta validation. Clavier : `A` à `D`, puis `Entrée`.
- **Vue d'ensemble** (accueil) : quiz terminés, score par vidéo, missions terminées, erreurs à revoir, et un bouton pour tout réinitialiser (avec confirmation).
- **Revoir mes erreurs** : rejoue seulement les questions ratées. Une question réussie sort de la liste.
- **Sources** : chaque quiz indique le `.srt` et le `script.md` de sa vidéo dans le dépôt, chaque mission son dossier dans `exercises/`.
- **Mission 1** : checklist, commandes à copier, vérification de ton JSON 4625, export pour ta PR.
- **Mission 2** : lecture de la règle, hypothèse, ATT&CK, faux positifs, test plan, export pour ta PR.
- **Mission 3** : trois alertes, une par une, puis export de `triage.md`.

## À savoir

- La page ne lance ni Docker ni `sigma check` : tu tapes les commandes dans ton terminal, puis tu colles le résultat.
- Les exports sont des fichiers à télécharger ou à copier. C'est toi qui les places dans ta branche.
- Ta progression reste dans ce navigateur (`localStorage`). Une autre machine, un autre navigateur ou l'adresse `localhost` au lieu de `127.0.0.1` repartent de zéro.
- Après un `git pull`, recharge la page sans cache (`Cmd+Maj+R` sur Mac, `Ctrl+Maj+R` ailleurs) pour avoir la dernière version.
- Les réponses ne s'affichent pas avant ta validation, mais elles sont dans les fichiers de `data/`. C'est un outil d'entraînement, pas un examen surveillé.

## Mettre à jour le contenu

Les données sont générées depuis le dépôt par `sync.py` (Python 3, sans dépendance). Depuis la racine du dépôt :

```bash
python3 dashboard/sync.py          # régénère dashboard/data/
python3 dashboard/sync.py --check  # code de sortie 1 si une donnée a dérivé
```

| Fichier | Source | Mise à jour |
|---|---|---|
| `data/quizzes.json` | `quiz/quiz_videos.md` | Généré par `sync.py` |
| `data/win_bruteforce_4625.yml` | `rules/win_bruteforce_4625.yml` | Copié par `sync.py` |
| `data/sample_4625.json` | `exercises/01-lab-docker-github/evidence/sample_4625.json` | Copié par `sync.py` |
| `data/sources.json` | `videos/Vn/*.srt`, `videos/Vn/script.md`, `exercises/0N-*` | Généré par `sync.py` |
| `data/topics.json` | — | À la main : nom court de la notion de chaque question. `sync.py` signale celles qui manquent. |
| `data/missions.json` | `exercises/` | À la main : énoncés et corrigés paraphrasés, à relire quand un exercice change. |

Après toute modification de `quiz/`, `rules/` ou `exercises/`, lance `sync.py`, puis commite `dashboard/data/` avec le reste.

Polices : IBM Plex, licence SIL OFL 1.1 (`assets/fonts/OFL.txt`).
