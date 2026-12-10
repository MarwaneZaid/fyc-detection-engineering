# Règles de détection

Format : **Sigma** (agnostique SIEM). Conversion vers Wazuh / Elastic selon la décision #28.

| Fichier | Cas | ATT&CK |
|---|---|---|
| `win_bruteforce_4625.yml` | Brute force / spray | T1110 |
| `win_lsass_access.yml` | Accès LSASS | T1003 |
| `win_rdp_sensitive.yml` | RDP compte sensible | T1021.001 |

Chaque PR de règle doit inclure : description, FP connus, idée de test lab.
