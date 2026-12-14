# STATUS — 2026-12-06 (A→Z terminé côté socle)

## Fait

- [x] Structure dossiers complète + `COURSE_INDEX.md` + `MOODLE_CHECKLIST.md`
- [x] Poly intro + ch.1–7 brouillons
- [x] Scripts V0–V15
- [x] Décisions SIEM / nb vidéos / rôles
- [x] 3 règles Sigma + 3 exercices + examen
- [x] Exercices 1–3 enrichis (énoncé, corrigé, evidence 4625, triage exemple)
- [x] Docker cold-start documenté (+ vérifs exo 1)
- [x] Pipeline Remotion multi-vidéos (`npm run course`)
- [x] **MP4 V0→V13 générés** → `out/course/` (dossier local du projet)
- [x] Checklist perso : `CHECK_MARWANE.md`

## À valider / suite humaine

- [x] **#28 Wazuh** retenu pour le lab (2026-12-15)
- [ ] Mentor : #29 13 vidéos, #30 rôles

- [ ] **Mettre à jour `PROGRESS.md`** (deadlines + % par carte) — sync avec Victor
- [ ] Upload Moodle des MP4
- [ ] Poly → 40 pages (enrichissement)
- [ ] Cold start Docker **testé** machine réelle (#36 — Jacques)
- [ ] Assigner exos #24–#26 si besoin + PR GitHub du socle



## Exports vidéo

| ID | Fichier |
|---|---|
| V0–V13 | `out/course/Vx_FINAL.mp4` (V0, V1, V3, V5–V11, V13 : scripts modifiés lors de la revue du 2026-12-15, à régénérer) |

Rebuild : `cd ../videos/remotion-fyc && npm run course`
