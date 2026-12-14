# Chapitre 2 — ATT&CK, Kill Chain, Pyramid of Pain

## Objectif

Donner un langage commun pour décrire les attaques et choisir ce qu’on détecte (comportement vs IOC jetable).

## 2.1 MITRE ATT&CK

**ATT&CK** (Adversarial Tactics, Techniques, and Common Knowledge) est une base de connaissances publique des comportements d’attaquants observés en conditions réelles. Elle s’organise en trois niveaux, à lire dans cet ordre :

1. **Tactic** — le *pourquoi* : le but de l’attaquant à une étape. Exemples : Initial Access (entrer), Execution (faire tourner du code), Persistence (rester), Credential Access (voler des identifiants), Command and Control (piloter la machine à distance), Exfiltration (faire sortir des données).
2. **Technique** (et **sous-technique**) — le *comment*. Exemples : T1110 Brute Force et T1003 OS Credential Dumping, toutes deux sous la tactic Credential Access ; T1003.001 est la sous-technique « LSASS Memory ».
3. **Procedure** — le détail concret chez un acteur : quel outil, quelle commande, dans quel ordre.

Une fois ces trois niveaux compris, on peut utiliser le sigle **TTP** (Tactics, Techniques and Procedures) : il désigne ces trois niveaux ensemble, c’est-à-dire un comportement, pas seulement une IP ou un hash.

> Piège : **Command and Control** (C2 : la machine infectée est pilotée à distance) et **Exfiltration** (faire sortir des données) sont deux tactics distinctes, même si elles apparaissent souvent dans la même attaque.

Fil rouge du cours : tactic Credential Access → technique T1110 (brute force) → procedure : tel outil avec telle liste de mots de passe.

Implication SOC : une bonne détection cible un comportement réutilisable, pas un indicateur qui expire demain.

## 2.2 Cyber Kill Chain (Lockheed Martin)

Modèle linéaire en sept étapes : reconnaissance → armement (*weaponization*) → livraison (*delivery*) → exploitation → installation → commande et contrôle (C2) → actions sur l’objectif. Utile pour raconter une attaque ; moins granulaire qu’ATT&CK pour écrire des règles. (Ici « C2 » est une étape de la Kill Chain ; dans ATT&CK c’est une tactic.)

Usage pédagogique : situer *où* dans la chaîne on détecte (plus tôt = mieux, mais souvent plus de faux positifs).

## 2.3 Pyramid of Pain (David Bianco)

Plus on force l’attaquant à changer quelque chose de coûteux, plus la détection « fait mal » :

Un **IOC** (Indicator of Compromise) est une trace technique d’une attaque connue : hash, adresse IP, nom de domaine.

| Niveau (bas → haut) | Exemple | Difficulté à changer pour l’attaquant |
|---|---|---|
| Valeurs de hash | empreinte d’un fichier | Triviale (un octet change le hash) |
| Adresses IP | serveur loué | Facile |
| Noms de domaine | domaine de C2 | Simple (un peu de temps et d’argent) |
| Artefacts réseau / système | clé de registre, en-tête réseau particulier | Gênante |
| Outils | programme de dump d’identifiants | Difficile |
| TTP | comportement complet | Très difficile |

Le cours privilégie volontairement le haut de la pyramide (comportements), tout en montrant pourquoi les IOC restent utiles en enrichissement.

## 2.4 Relier alerte et technique

Exercice mental récurrent :

1. Quelle alerte ?
2. Quels logs ?
3. Quelle technique ATT&CK ?
4. Quel faux positif prévisible ?

## À retenir

- ATT&CK = langage commun, en trois niveaux : tactic (pourquoi), technique (comment), procedure (détail concret) ; TTP = les trois ensemble.
- Kill Chain = récit linéaire.
- Pyramid of Pain = privilégier les TTP.
- Mapper alerte ↔ technique avant d’écrire la règle.

## Liens

- Vidéos : V3 (ATT&CK), V4 (Kill Chain / Pyramid of Pain).
