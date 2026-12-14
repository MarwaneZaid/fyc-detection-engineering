# Corrigé — Mission 2

## Checkpoints

| # | Attendu |
|---|---|
| A | Hypothèse = idée métier testable ; règle = traduction technique (logs, logique, seuil) |
| B | Pour savoir **quoi** couvrir et éviter d’écrire du bruit sans intention claire |
| C | Mute = on cache le problème ; tuner = on **mesure**, on ajuste, on documente, on garde la couverture |
| D | Vérifier que la règle ne sonne pas sur le trafic normal / le cas minimal |

## Piège atelier

La règle de départ est **volontairement incomplète** : elle compte les échecs (4625) mais ne regarde pas le succès (4624) qui suit. Un bon rendu le **nomme** et propose soit une corrélation « échecs puis succès » (`temporal_ordered`), soit un critère de triage explicite (« chercher un 4624 de la même IP »).

## Améliorations acceptables (exemples)

- Filtre `LogonType` (par exemple exclure le type 5, services)  
- Seuil et fenêtre justifiés (par exemple 20 échecs en 10 minutes si la baseline est bruyante)  
- Allowlist jump host **précise** + owner + date  
- Alignement description ↔ condition (corrélation avec le succès 4624, ou description honnête)  
- Test : 15× 4625 + 1× 4624 → alerte ; 1× 4625 → silence

## Exemple de rendu valide (testé avec `sigma check`)

Filtre les échecs de type 5 (services) et passe à 20 échecs en 10 minutes :

```yaml
title: Windows Failed Logon (4625), hors comptes de service
name: fyc_win_failed_logon
id: 5a1e2c0e-3c55-4b5a-9d57-0c1f0e6a7b11
status: experimental
description: Échec de logon 4625 hors LogonType 5 (services) et hors sources vides.
author: Exemple corrigé
date: 2026/12/15
tags:
  - attack.credential-access
  - attack.t1110
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4625
  filter_service:
    LogonType: 5
  filter_no_source:
    IpAddress:
      - '-'
      - '::1'
      - '127.0.0.1'
  condition: selection and not filter_service and not filter_no_source
falsepositives:
  - Mot de passe mal tapé (un échec isolé est normal)
level: informational
---
title: Windows Multiple Failed Logons From Same Source (seuil 20 / 10 min)
id: 7b2f3d1f-4d66-4c6b-8e68-1d2a1f7b8c22
status: experimental
description: Au moins 20 échecs de logon depuis la même IP en 10 minutes.
author: Exemple corrigé
date: 2026/12/15
tags:
  - attack.credential-access
  - attack.t1110
correlation:
  type: event_count
  rules:
    - fyc_win_failed_logon
  group-by:
    - IpAddress
  timespan: 10m
  condition:
    gte: 20
falsepositives:
  - Scanner de vulnérabilités connu (à mettre en allowlist précise, avec responsable et date)
  - Plusieurs utilisateurs derrière une même IP (NAT)
level: high
```

Barème indicatif (/10) : hypothèse + ATT&CK (3), qualité de la règle et du diff (4), FP + test plan + checkpoints (3).

## Refus typique

- Pas d’hypothèse / pas d’ATT&CK  
- Seuil absurde  
- YAML cassé, ou `sigma check` en erreur (id qui n'est pas un UUID, tags avec underscore au lieu de tirets, `timeframe` au lieu de `timespan` dans une règle de corrélation)  
- « J’ai copié Sigma GitHub » sans justification  
- Ignorer le décalage description / condition
