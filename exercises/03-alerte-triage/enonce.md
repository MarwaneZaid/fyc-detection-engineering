# Exercice 3 — Alerte et triage

**Durée indicative :** 45–60 min  
**Issue :** [#26](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/26)  
**Prérequis :** V1 (SOC / tiers) + cas des règles `rules/`

## Objectif

Décider **NOTHING** / **CONSULT** / **ESCALATE** sur 3 alertes fictives, avec justification écrite (niveau Tier 1).

## Scénarios

### Alerte 1 — Rafale 4625 puis 4624

- 40× EventID **4625** puis 1× **4624**
- Source : IP jump host **connue** (`10.0.0.10`)
- Compte : `svc_backup` (service)
- Heure : **03:00** (astreinte documentée dans le runbook)

### Alerte 2 — Accès LSASS

- Sysmon EventID **10** (ProcessAccess)
- `TargetImage` = `lsass.exe`
- `SourceImage` = `powershell.exe`
- Session utilisateur **standard** (pas admin IT)
- Hors allowlist EDR / maintenance

### Alerte 3 — RDP compte sensible

- EventID **4624**, LogonType **10** (RDP)
- Compte : `finance-adm`
- Source : IP **inconnue** (pas dans jump hosts)
- Heures ouvrées

## Livrable

Fichier `triage.md` à la racine de ta branche `prenom/ex3-triage` :

```
Alerte 1: DECISION — justification (ATT&CK si pertinent)
Alerte 2: ...
Alerte 3: ...
```

Décisions autorisées : `NOTHING` | `CONSULT` | `ESCALATE`

## Critères

| Critère | Points |
|---|---|
| Décisions cohérentes | 4 |
| Justifications (contexte + risque) | 4 |
| Lien ATT&CK | 2 |
