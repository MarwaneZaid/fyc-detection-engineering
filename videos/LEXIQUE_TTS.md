# Lexique voix de synthèse (TTS)

Retour mentor du 2026-12-14 : la voix prononce mal certains termes. Ce fichier liste, pour chaque terme difficile, **comment l'écrire dans le texte à dire** pour que la voix le lise correctement. À reporter dans `speak_lexicon.py` (hors dépôt, sur le Mac de Marwane) et à **valider à l'oreille** : les formes marquées « à tester » sont des propositions, pas des certitudes.

Règle générale : l'**écran** et les **sous-titres** gardent l'écriture normale (C2, T1110, 4625). Seule la **voix** reçoit la forme parlée.

| Terme (écran) | Forme pour la voix | Statut |
|---|---|---|
| C2 | C deux | déjà appliqué dans V0, V3 |
| TTP | T T P | déjà appliqué dans V0, V3 |
| IP | I P | déjà appliqué (V0, V1, V3, V5–V13) |
| IR | I R | déjà appliqué dans V1 |
| EDR / XDR | E D R / X D R | à tester |
| SOAR | sor (ou S O A R) | à tester |
| SOC | S O C ou « sok » | à tester, choisir une seule forme pour tout le cours |
| SIEM | S I E M ou « sim » | à tester, choisir une seule forme pour tout le cours |
| RETEX | rétex | à tester |
| RDP / NLA | R D P / N L A | déjà appliqué dans V5, V11 |
| LSASS | L S A S S | à tester |
| UUID / YAML | U U I D / yamèl | à tester |
| Wazuh | Ouazou | à tester |
| Sysmon | Sismonne | à tester |
| Mitre ATT&CK | Mitre Attack | déjà appliqué (le « & » et l'apostrophe gênent la voix) |
| Tier 1 / 2 / 3 | Tier un / deux / trois | à tester |
| playbook | plé-bouk | à tester |

## Numéros de technique ATT&CK

| Écran | Voix |
|---|---|
| T1110 | T mille cent dix |
| T1003 | T mille trois |
| T1003.001 | T mille trois point zéro zéro un |
| T1021.001 | T mille vingt et un point zéro zéro un |
| T1059.001 | T mille cinquante-neuf point zéro zéro un |
| T1071 | T mille soixante et onze |

## Event IDs et valeurs

À lire **chiffre par chiffre** (sinon la voix dit « quatre mille six cent vingt-cinq »).

| Écran | Voix |
|---|---|
| 4624 | quatre six deux quatre |
| 4625 | quatre six deux cinq |
| 4688 | quatre six huit huit |
| 7045 | sept zéro quatre cinq |
| Sysmon 10 | Sysmon dix |
| LogonType 10 | LogonType dix |
| 0x1410 | zéro x un quatre un zéro |

## À faire dans les scripts de Victor

V2, V4, V12 et V14 contiennent encore des numéros écrits en chiffres (4625, 4624, 7045, T1110, 60122…) et des sigles (IP, C2). Si ces vidéos passent par la voix de synthèse, appliquer ce lexique avant le rendu. Si Victor les enregistre à la voix, ignorer ce fichier pour ces vidéos.
