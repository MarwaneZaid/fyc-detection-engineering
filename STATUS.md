# STATUS — mis à jour le 2026-12-15 (A→Z terminé côté socle)

## Fait

- [x] Structure dossiers complète + `COURSE_INDEX.md` + `MOODLE_CHECKLIST.md`
- [x] Poly intro + ch.1–7 brouillons
- [x] Scripts V0–V15
- [x] Décisions SIEM / nb vidéos / rôles
- [x] 3 règles Sigma + 3 exercices + examen
- [x] Exercices 1–3 enrichis (énoncé, corrigé, evidence 4625, triage exemple)
- [x] Docker cold-start documenté (+ vérifs exo 1)
- [x] Pipeline Remotion multi-vidéos (`npm run course`)
- [x] **MP4 V0→V14 régénérés le 2026-12-15** → `out/course/` (dossier local du projet). V0 : 2 min 29 (max 3 min) ; V1 : 5 min 05
- [x] Checklist perso : `CHECK_MARWANE.md`

## À valider / suite humaine

- [x] **#28 Wazuh** retenu pour le lab (2026-12-15)
- [x] **#29 réglé le 2026-12-15** : la consigne ESGI impose 13 à 15 vidéos de cours ; V1 à V14 = 14 vidéos, V14 (rapport) est dans le cours. Plus d'accord mentor à attendre.
- [ ] Mentor : #30 rôles (Victor et Jacques doivent encore confirmer)

- [ ] **Mettre à jour `PROGRESS.md`** (deadlines + % par carte) — sync avec Victor
- [ ] Upload Moodle des MP4
- [ ] Poly → 40 pages (enrichissement)
- [ ] Cold start Docker **testé** machine réelle (#36 — Jacques)
- [ ] Assigner exos #24–#26 si besoin + PR GitHub du socle



## À étoffer (vidéos provisoires)

- [ ] **V5 à V11 et V13 sont des versions provisoires d'environ 1 min 30 chacune.** À étoffer (exemples, démonstrations à l'écran, cas détaillés), dans la limite de 8 minutes maximum par vidéo (consigne ESGI).
- [ ] Toutes les vidéos doivent être sous-titrées (V0 à V14).

## Exports vidéo

| ID | Fichier |
|---|---|
| V0–V14 | `out/course/Vx_FINAL.mp4` (tous régénérés le 2026-12-15 d'après les scripts de la revue ; V0 réécrite pour tenir en 3 min, ATT&CK détaillé passé dans V1) |

Rebuild : `cd ../videos/remotion-fyc && npm run course`
