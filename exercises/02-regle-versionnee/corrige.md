# Corrigé — Exercice 2

## Exemple d’amélioration acceptable

Sur `rules/win_bruteforce_4625.yml` :

- Ajouter un filtre sur `LogonType` (exclure type 5 service si bruit lab).
- Documenter seuil `> 10` / 10 min comme point de tuning (pas une vérité absolue).
- Test plan : rejouer **15× 4625** puis **1× 4624** depuis la même `IpAddress` en lab ; vérifier qu’une alerte part, puis qu’un seul 4625 ne part pas.

## Section PR attendue (modèle)

```md
### Hypothèse
Une rafale d'échecs 4625 depuis une même IP, suivie d'un succès, indique un brute force / spray.

### ATT&CK
T1110 (Credential Access)

### Faux positifs
- Scan vulnérabilités mal cadré
- Compte service avec mauvais secret (boucle)

### Test plan
1. Rejouer 15× sample_4625.json (même IpAddress)
2. Rejouer 1× 4624 succès
3. Confirmer alerte ; contrôler qu'1 seul 4625 ne déclenche pas
```

## Refus typique

- Règle sans ATT&CK, sans FP, ou seuil absurde (`> 0` sur 24 h).
- YAML cassé (CI / relecture locale échoue).
- Copier-coller sans hypothèse écrite.
