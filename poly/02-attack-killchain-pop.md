# Chapitre 2 — ATT&CK, Kill Chain, Pyramid of Pain

## Objectif

Donner un langage commun pour décrire les attaques et choisir ce qu’on détecte (comportement vs IOC jetable).

## 2.1 MITRE ATT&CK

**ATT&CK** est un catalogue de techniques d’adversaires observées en conditions réelles. Une entrée typique :

- **Tactic** — le *pourquoi* (Initial Access, Execution, Persistence…).
- **Technique / sous-technique** — le *comment* (ex. T1059.001 PowerShell).
- **Procedure** — l’implémentation concrète chez un acteur.

Un **TTP** décrit donc un comportement, pas seulement une IP ou un hash.

Implication SOC : une bonne détection cible un comportement réutilisable, pas un indicateur qui expire demain.

## 2.2 Cyber Kill Chain (Lockheed Martin)

Modèle linéaire en étapes (reconnaissance → weaponization → delivery → exploitation → installation → C2 → actions on objectives). Utile pour raconter une attaque ; moins granulaire qu’ATT&CK pour écrire des règles.

Usage pédagogique : situer *où* dans la chaîne on détecte (plus tôt = mieux, mais souvent plus de faux positifs).

## 2.3 Pyramid of Pain (David Bianco)

Plus on force l’attaquant à changer quelque chose de coûteux, plus la détection « fait mal » :

| Niveau (bas → haut) | Exemple | Coût pour l’attaquant |
|---|---|---|
| Hash / IP / Domaine | IOC | Faible (rotation facile) |
| Outils | binary custom | Moyen |
| TTP | procédure | Élevé |

Le cours privilégie volontairement le haut de la pyramide (comportements), tout en montrant pourquoi les IOC restent utiles en enrichissement.

## 2.4 Relier alerte et technique

Exercice mental récurrent :

1. Quelle alerte ?
2. Quels logs ?
3. Quelle technique ATT&CK ?
4. Quel faux positif prévisible ?

## À retenir

- ATT&CK = langage commun des techniques.
- Kill Chain = récit linéaire.
- Pyramid of Pain = privilégier les TTP.
- Mapper alerte ↔ technique avant d’écrire la règle.

## Liens

- Vidéos : V3 (ATT&CK), V4 (Kill Chain / Pyramid of Pain).
