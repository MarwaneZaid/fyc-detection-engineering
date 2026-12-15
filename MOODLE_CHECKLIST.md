# Checklist dépôt Moodle

## Avant upload

- [ ] Décisions #28 #30 validées mentor (#29 réglée par la consigne ESGI le 2026-12-15)
- [ ] MP4 dans `out/course/` du projet local (V0–V14), régénérés le 2026-12-15 ; V0 ≤ 3 min, V1–V14 ≤ 8 min, tous sous-titrés
- [ ] Liens ou fichiers Moodle + description courte par vidéo
- [ ] Poly PDF (export depuis `poly/` — pandoc recommandé)
- [ ] ZIP `rules/` + `exercises/` + `exam/` + `quiz/` + `docker/` (README, compose, .env.example) — jamais de fichier `.env`

- [ ] Quiz par vidéo : importer `quiz/moodle_quiz.gift` dans la banque de questions (format GIFT, catégories `FYC/V1` … `FYC/V14`), puis un test Moodle après chaque vidéo — voir `quiz/README.md`
- [ ] Examen final (75 min, /20, format ESGI A/B/C/D) : déposer `exam/sujet.md`, `exam/corrige.md` et `exam/bareme.md` (corrigé et barème hors accès étudiant)

## Pandoc poly (exemple)

```bash
cd poly
pandoc 00-intro.md 01-soc-siem.md 02-attack-killchain-pop.md \
  03-logs-sysmon.md 04-methode-regles.md 05-trois-cas.md \
  06-07-tuning-triage-rapport.md glossaire.md references.md \
  -o ../FYC_Detection_Engineering_POLY.pdf \
  --toc -V geometry:margin=2.5cm
```

## Nommage Moodle suggéré

`FYC_V0_Intro.mp4` … `FYC_V14_Rapport.mp4`
