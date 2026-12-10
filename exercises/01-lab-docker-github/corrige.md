# Corrigé — Exercice 1

## Attendu

- `docker compose up -d` (ou commande doc) sans erreur bloquante ; `docker compose ps` montre les services up.
- Preuve : capture dashboard **ou** `curl` API manager (ex. `https://localhost:55000` selon compose) documenté dans la PR.
- Evidence : au moins un event **4625** avec `Timestamp`, `IpAddress`, `TargetUserName` (anonymisés). Référence : `evidence/sample_4625.json`.
- PR : description remplie, pas de secrets, branche `prenom/ex1-lab`.

## Exemple de preuve curl (à adapter)

```bash
curl -k -u wazuh-wui:ChangeMe_LabOnly \
  -X GET "https://localhost:55000/"
```

Si l’API répond (même 401/403 JSON), le manager écoute — noter le code HTTP dans la PR.

## Erreurs fréquentes

- Oublier la RAM Docker (≥ 4–8 Go selon stack).
- Commit de `.env` avec mots de passe.
- Log non anonymisé (noms réels, IP publiques).
- Evidence au mauvais chemin (hors `exercises/01-lab-docker-github/evidence/`).
