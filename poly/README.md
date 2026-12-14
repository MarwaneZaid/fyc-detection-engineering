# Poly — Detection Engineering pour un SOC

Cible : **40 pages ± 2** (FYC ESGI 2026-2027).

## Plan

| Fichier | Chapitre | Responsable indicatif |
|---|---|---|
| [00-intro.md](00-intro.md) | Intro et objectifs | Marwane |
| [01-soc-siem.md](01-soc-siem.md) | SOC et SIEM | Younès |
| [02-attack-killchain-pop.md](02-attack-killchain-pop.md) | ATT&CK, Kill Chain, Pyramid of Pain | Younès |
| [03-logs-sysmon.md](03-logs-sysmon.md) | Logs Windows et Sysmon | à répartir |
| [04-methode-regles.md](04-methode-regles.md) | Méthode et règles | à répartir |
| [05-trois-cas.md](05-trois-cas.md) | Trois cas (4625, LSASS, RDP) | à répartir |
| [06-07-tuning-triage-rapport.md](06-07-tuning-triage-rapport.md) | Tuning, triage, rapport | à répartir |
| [glossaire.md](glossaire.md) | Glossaire (termes du cours, par chapitre) | groupe |
| [references.md](references.md) | Bibliographie | groupe |

## Conventions

- Français académique, définitions en **gras** à la première occurrence.
- Chaque chapitre : objectif → notions → exemple → pièges → lien lab / vidéo.
- Citations MITRE, Microsoft Learn, documentation Wazuh (SIEM retenu, voir `decisions/`).
- Chaque terme technique est défini à sa première occurrence dans le poly ; `glossaire.md` les regroupe.
- Export final : PDF unique pour Moodle (pandoc ou Word).
