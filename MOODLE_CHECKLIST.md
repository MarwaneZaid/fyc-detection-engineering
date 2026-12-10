# Checklist dépôt Moodle

## Avant upload

- [ ] Décisions #28 #29 #30 validées mentor
- [ ] MP4 dans `/Users/skat/Desktop/fyc/out/course/` (V0–V13)
- [ ] Liens ou fichiers Moodle + description courte par vidéo
- [ ] Poly PDF (export depuis `poly/` — pandoc recommandé)
- [ ] ZIP `rules/` + `exercises/` + `exam/` + `docker/README.md`

## Pandoc poly (exemple)

```bash
cd poly
pandoc 00-intro.md 01-soc-siem.md 02-attack-killchain-pop.md \
  03-logs-sysmon.md 04-methode-regles.md 05-trois-cas.md \
  06-07-tuning-triage-rapport.md references.md \
  -o ../FYC_Detection_Engineering_POLY.pdf \
  --toc -V geometry:margin=2.5cm
```

## Nommage Moodle suggéré

`FYC_V0_Intro.mp4` … `FYC_V13_Triage.mp4`
