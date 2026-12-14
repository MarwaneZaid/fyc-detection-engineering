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

## Catalogue (13 + V0)

| ID | Titre | Script |
|---|---|---|
| V0 | Présentation du cours | [V0/script.md](V0/script.md) |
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

V14/V15 : optionnels (voir `decisions/2026-13-ou-15-videos.md`).

Autres fichiers : `LEXIQUE_TTS.md` (écriture des sigles et numéros pour la voix de synthèse), `V1/script0.md` (ancienne version, à supprimer).

## Rebuild

```bash
cd ../videos/remotion-fyc
npm run course          # V0→V13
npm run course:v0v1     # rapide
```
