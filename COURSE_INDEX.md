# FYC — Index A→Z

**Cours :** Detection Engineering pour un SOC  
**Promo :** ESGI 2026-2027  
**Dépôt :** ce dossier (`Untitled` = clone `fyc-detection-engineering`)  
**Lab :** Wazuh (décision #28, `decisions/2026-wazuh-vs-elastic.md`)

## 1. Parcours étudiant

1. Lire `poly/00-intro.md` (le glossaire `poly/glossaire.md` sert de référence)
2. Suivre les vidéos V0 → V14 (`videos/`) : V0 présente l'équipe et le parcours, V1 à V14 sont le cours
3. Monter le lab Docker (`docker/`) — issue #36
4. Exercices 1 → 3 (`exercises/`) — issues #24 #25 #26
5. Lire les règles Sigma (`rules/`)
6. Après chaque vidéo, faire son quiz (`quiz/`, importé dans Moodle)
   - Quiz et exercices se font aussi pas à pas dans le tableau de bord local : [`dashboard/`](dashboard/README.md)
7. Passer l'examen final (`exam/`) : 75 min, QCM + mapping + conception + triage

Document interne (hors parcours étudiant) : `CHECK_MARWANE.md`.

## 2. Carte des livrables

| Bloc | Dossier | État |
|---|---|---|
| Poly | `poly/` | Brouillon structuré + glossaire (à étoffer → 40 p.) |
| Vidéos | `videos/` + exports `../out/course/` | Scripts V0–V14 (V1–V14 = 14 vidéos de cours, 8 min max ; V15 optionnelle) ; MP4 générés hors Git |
| Décisions | `decisions/` | Wazuh (retenu), nombre de vidéos (réglé par la consigne ESGI : 14), rôles |
| État | `etat/` | Hebdo |
| Rules | `rules/` | 3 cas Sigma (4 règles) + pipeline Wazuh |
| Exercises | `exercises/` | 3 + corrigés |
| Quiz | `quiz/` | 62 QCM V1–V14 (Markdown + GIFT Moodle) |
| Exam | `exam/` | Sujet 75 min /20 au format ESGI (A QCM 6, B mapping 5, C conception 5, D triage 4) + corrigé + barème |
| Lab | `docker/` | Compose léger + procédure officielle Wazuh v4.9.0 |
| Rapport | `rapport/rapport incident/` | Modèle de rapport d'incident |

## 3. Vidéos ↔ Poly ↔ Lab

| Vidéo | Titre | Poly | Lab / exo / règle |
|---|---|---|---|
| V0 | Présentation de l'équipe et du parcours (3 min max) | 00 | — |
| V1 | Qu'est-ce qu'un SOC ? (+ MITRE ATT&CK en bref) | 01 | — |
| V2 | SIEM | 01 | docker (option A), exo 1 |
| V3 | MITRE ATT&CK | 02 | — |
| V4 | Kill Chain / Pyramid of Pain | 02 | — |
| V5 | Logs Windows | 03 | exo 1 |
| V6 | Sysmon | 03 | — |
| V7 | Méthode | 04 | exo 2 |
| V8 | Écrire une règle | 04 | exo 2 |
| V9 | Brute force 4625 | 05 | `rules/win_bruteforce_4625.yml`, exo 2 |
| V10 | LSASS | 05 | `rules/win_lsass_access.yml` |
| V11 | RDP et comptes à risque | 05 | `rules/win_rdp_sensitive.yml`, exo 3 |
| V12 | Tuning et faux positifs | 06–07 | exo 2 |
| V13 | Triage Tier 1 | 06–07 | exo 3 |
| V14 | Rapport d'incident | 07 | `rapport/` |
| V15 | Synthèse (optionnelle) | — | — |

## 4. Production vidéo

Moteur : `../videos/remotion-fyc/`  
Exports : `../out/course/Vx_FINAL.mp4`  
Commande : `npm run course` (voir remotion-fyc/package.json)  
Voix de synthèse : `videos/LEXIQUE_TTS.md` (prononciation des sigles et numéros)

## 5. Statut vivant

Voir [`STATUS.md`](STATUS.md) et [`PROGRESS.md`](PROGRESS.md).
