# FYC — Index A→Z

**Cours :** Detection Engineering pour un SOC  
**Promo :** ESGI 2026-2027  
**Dépôt :** ce dossier (`Untitled` = clone `fyc-detection-engineering`)

## 1. Parcours étudiant

1. Lire `poly/00-intro.md`
2. Suivre les vidéos V0 → V13 (`videos/`)
3. Lab Docker (`docker/`) — issue #36
4. Exercices 1→3 (`exercises/`) — issues #24 #25 #26
5. Check Marwane : `CHECK_MARWANE.md`

5. Règles Sigma (`rules/`)
6. Examen (`exam/`)

## 2. Carte des livrables

| Bloc | Dossier | État |
|---|---|---|
| Poly | `poly/` | Brouillon structuré (à étoffer → 40 p.) |
| Vidéos | `videos/` + exports `../out/course/` | Pipeline + scripts ; MP4 générés hors Git |
| Décisions | `decisions/` | Wazuh, 13 vidéos, rôles |
| État | `etat/` | Hebdo |
| Rules | `rules/` | 3 Sigma |
| Exercises | `exercises/` | 3 + corrigés |
| Exam | `exam/` | Sujet / corrigé / barème |
| Lab | `docker/` | Compose Wazuh |

## 3. Vidéos ↔ Poly ↔ Lab

| Vidéo | Poly | Lab / exo |
|---|---|---|
| V0 Intro | 00 | — |
| V1 SOC | 01 | — |
| V2 SIEM | 01 | docker |
| V3 ATT&CK | 02 | — |
| V4 Kill Chain / PoP | 02 | — |
| V5 Logs Windows | 03 | exo1 |
| V6 Sysmon | 03 | exo1 |
| V7 Méthode | 04 | — |
| V8 Règle | 04 | exo2 |
| V9 4625 | 05 | rules + exo3 |
| V10 LSASS | 05 | rules |
| V11 RDP | 05 | rules |
| V12 Tuning | 06–07 | exo2 |
| V13 Triage | 06–07 | exo3 |

## 4. Production vidéo

Moteur : `../videos/remotion-fyc/`  
Exports : `../out/course/Vx_FINAL.mp4`  
Commande : `npm run course` (voir remotion-fyc/package.json)

## 5. Statut vivant

Voir [`STATUS.md`](STATUS.md).
