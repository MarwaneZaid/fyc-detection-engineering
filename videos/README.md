# Vidéos du cours

## Où sont les MP4 ?

Les binaires ne sont **pas** dans Git. Exports locaux :

```
<dossier du projet>/out/course/Vx_FINAL.mp4
```

Chaque dossier `Vx/` contient :
- `script.md` — script pédagogique
- `EXPORT.md` — chemin du dernier rendu (après build)
- `out/Vx_FINAL.mp4` — copie locale (gitignorée)

## Catalogue (V0 + 14 vidéos de cours)

Consigne ESGI : V0 = 3 min max ; 13 à 15 vidéos de cours de 8 min max, sous-titrées. V1–V14 = 14 vidéos (conforme, voir `decisions/2026-13-ou-15-videos.md`).

| ID | Titre | Script |
|---|---|---|
| V0 | Présentation de l'équipe et du parcours | [V0/script.md](V0/script.md) |
| V1 | Qu’est-ce qu’un SOC ? | [V1/script.md](V1/script.md) |
| V2 | SIEM | [V2/script.md](V2/script.md) |
| V3 | MITRE ATT&CK | [V3/script.md](V3/script.md) |
| V4 | Kill Chain & Pyramid of Pain | [V4/script.md](V4/script.md) |
| V5 | Logs Windows | [V5/script.md](V5/script.md) |
| V6 | Sysmon | [V6/script.md](V6/script.md) |
| V7 | Méthode Detection Engineering | [V7/script.md](V7/script.md) |
| V8 | Écrire une règle | [V8/script.md](V8/script.md) |
| V9 | Brute force 4625 | [V9/script.md](V9/script.md) |
| V10 | LSASS | [V10/script.md](V10/script.md) |
| V11 | RDP et comptes à risque | [V11/script.md](V11/script.md) |
| V12 | Tuning et faux positifs | [V12/script.md](V12/script.md) |
| V13 | Triage Tier 1 | [V13/script.md](V13/script.md) |
| V14 | Rapport d'incident | [V14/script.md](V14/script.md) |

V15 (synthèse) : optionnelle, hors comptage.

V5 à V11 et V13 : versions provisoires (environ 1 min 30), à étoffer dans la limite de 8 min.

Autres fichiers : `LEXIQUE_TTS.md` (écriture des sigles et numéros pour la voix de synthèse), `V1/script0.md` (ancienne version, à supprimer).

## Rebuild

```bash
cd ../videos/remotion-fyc
npm run course          # V0→V14
npm run course:v0v1     # rapide
```
