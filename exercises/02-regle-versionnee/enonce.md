# Mission 2 — Écrire une détection (pas juste un YAML)

**Durée :** 60–90 min · **Issue :** [#25](https://github.com/MarwaneZaid/fyc-detection-engineering/issues/25) · **/10**  
**Tu apprends à :** formuler une hypothèse, la traduire en règle Sigma, lister les FP, proposer un test lab.

> Prérequis : Mission 1. Vidéos à voir : V7, V8, V9. Branche : `prenom/ex2-rule`.  
> Fichier de départ : `rules/win_bruteforce_4625.yml` (deux règles : une règle de base 4625 et une règle de **corrélation** qui compte les échecs)  
> Outil : `sigma-cli` (voir `rules/README.md`).

---

## Avant de commencer — atelier 5 min

Lis `rules/win_bruteforce_4625.yml` **sans la modifier**. Réponds (brouillon perso) :

1. En une phrase : *que cherche-t-elle ?*  
2. Quelle technique ATT&CK te vient ?  
3. Cite **un** faux positif possible.
4. **Piège pédagogique :** la règle compte seulement les échecs (4625). Elle ne regarde pas s'il y a un **succès (4624)** juste après, alors que c'est ce qui rend l'alerte vraiment grave. Comment pourrais-tu l'ajouter, ou comment le traiter au triage ?

Tu colleras des versions peaufinées dans la PR.

---

## Étape A — Hypothèse (le vrai métier)

Complète ce canevas (obligatoire dans la PR) :

```text
SI [comportement observé dans les logs]
ALORS [risque / intention attaquant]
PARCE QUE [raison]
ON DÉTECTE AVEC [events / champs / seuil]
```

Exemple de départ (à améliorer, pas à copier bêtement) :  
*SI beaucoup d’échecs 4625 puis un succès 4624 depuis la même IP, ALORS brute force / spray possible…*

- [ ] Hypothèse écrite (3 phrases max)

**Checkpoint A** — Quelle est la différence entre une **hypothèse** et une **règle** ?

---

## Étape B — ATT&CK avant le clavier

1. Ouvre [attack.mitre.org](https://attack.mitre.org/) (ou ta fiche poly).  
2. Relie ton hypothèse à :
   - **Tactic** (pourquoi)  
   - **Technique** (comment), ex. T1110  

- [ ] Tactic + technique notées dans la PR

**Checkpoint B** — Pourquoi on mappe ATT&CK **avant** de toucher au YAML ?

---

## Étape C — Modifier la règle (interactif)

Choisis **une** amélioration (ou plus si tu assumes) :

| Option | Idée |
|---|---|
| 1 | Filtrer `LogonType` (ex. bruit type 5 service) |
| 2 | Ajuster seuil / timeframe et **justifier** |
| 3 | Allowlist d’IP jump host (précise, documentée) |
| 4 | Nouvelle variante `rules/fyc-*.yml` (par exemple une règle de corrélation `temporal_ordered` : échecs puis succès ; elle passe `sigma check` mais ne se convertit pas vers OpenSearch, à signaler dans la PR) |

Contraintes :

- YAML valide **et** `sigma check rules/*.yml` sans erreur (**résultat attendu :** `Found 0 errors` et `No validation issues found`) — colle la sortie dans la PR  
- `falsepositives` : **au moins 2**  
- Ne pas mettre un seuil absurde (`> 0` sur 24 h)

- [ ] Diff prêt

**Mini-jeu :** explique à un camarade en 30 secondes pourquoi ton changement **réduit le bruit** sans créer un angle mort. Note 2 phrases dans la PR.

**Checkpoint C** — « Mute la règle » vs « tuner la règle » : quelle différence pour le SOC ?

---

## Étape D — Test plan (lab Wazuh)

Écris un test **rejouable** (même si tu ne peux pas tout automatiser ce soir) :

```text
1. Préparer : …
2. Rejouer : N × 4625 + … depuis la même IpAddress
3. Attendu : alerte OUI / NON (exemple : 15 × 4625 + 1 × 4624 de la même IP en 5 minutes → OUI ; 1 × 4625 → NON)
4. Contrôle négatif : 1 seul 4625 → pas d’alerte
5. Si ça échoue : on regarde …
```

- [ ] Test plan dans la PR

**Checkpoint D** — À quoi sert le **contrôle négatif** ?

---

## Étape E — PR

Branche `prenom/ex2-rule`. Sections obligatoires :

1. Hypothèse (canevas)  
2. ATT&CK  
3. Ce que tu as changé (+ option 1–4)  
4. FP  
5. Test plan  
6. Réponses checkpoints A–D (courtes)

---

## Barème

| Critère | Points |
|---|---|
| Hypothèse + ATT&CK | 3 |
| Qualité règle / diff | 4 |
| FP + test plan + checkpoints | 3 |

## Ce que tu sauras dire après

« J’ai une hypothèse testable, mappée ATT&CK, une règle versionnée, des FP documentés, et un plan pour la valider en lab. »
