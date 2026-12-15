# Règles de détection

Format : **Sigma** (une règle écrite une fois, convertie vers plusieurs SIEM). Lab retenu : **Wazuh** (décision #28). L'indexer de Wazuh est basé sur OpenSearch : on convertit donc vers une requête OpenSearch.

| Fichier | Cas | ATT&CK | Logs nécessaires |
|---|---|---|---|
| `win_bruteforce_4625.yml` | Brute force / password spray (règle de base + corrélation ≥ 10 échecs / 5 min / IP) | T1110 | Security 4625 |
| `win_lsass_access.yml` | Accès mémoire à LSASS | T1003.001 | Sysmon Event ID 10 (à activer dans la config Sysmon) |
| `win_rdp_sensitive.yml` | RDP vers un compte sensible | T1021.001 | Security 4624, LogonType 10 |
| `pipelines/wazuh-windows.yml` | Correspondance champs Sigma → champs Wazuh | — | champs 4625 vérifiés avec logtest ; Sysmon non testé (#36) |

## Valider une règle (avant chaque PR)

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install sigma-cli pysigma-backend-opensearch
sigma check rules/*.yml            # attendu : 0 errors, 0 issues
sigma convert -t opensearch_lucene -p rules/pipelines/wazuh-windows.yml -s rules/win_lsass_access.yml
```

Une règle valide doit avoir un `id` au format UUID, des tags ATT&CK avec tirets (`attack.credential-access`, `attack.t1110`) et un `logsource` générique quand il existe (ex. `category: process_access`).

## Chaque PR de règle doit inclure

Description, faux positifs connus, idée de test lab, sortie de `sigma check`.

## Limites à connaître

- Sigma ne décrit pas « hors horaires » : ce critère se traite au triage.
- Le « 4625 puis 4624 » demande une corrélation temporelle (type `temporal_ordered` de la spec Sigma) : c'est l'option 4 de l'exercice 2. Elle est valide pour `sigma check`, mais les backends Elasticsearch / OpenSearch testés ne savent pas la convertir : elle reste un exercice d'écriture, ou un critère de triage.
- La conversion vers Wazuh a été testée en génération de requête, et les noms de champs du 4625 ont été comparés à un événement décodé dans le lab (2026-12-15). Les requêtes n'ont pas été exécutées sur de vraies alertes. Les champs de l'indexer sont des `keyword` : les recherches par motif (ex. `*\\lsass.exe`) sont sensibles à la casse.
