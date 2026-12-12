# Chapitre 2 — ATT&CK, Kill Chain et Pyramid of Pain

| | |
|---|---|
| Vidéos | V3 — MITRE ATT&CK · V4 — Kill Chain et Pyramid of Pain |
| Volume visé | 6 pages |
| Statut | Brouillon, en attente de relecture d'un autre membre |

## Objectif

Donner un langage commun pour dire ce qu'une alerte est censée voir. À la fin du chapitre, vous lisez une technique ATT&CK, vous situez une campagne dans la Kill Chain, et vous choisissez un indicateur haut dans la Pyramid of Pain : un TTP plutôt qu'une adresse IP.

Le cours ne couvre pas toute la matrice. Il s'en sert pour nommer trois cas Windows / Active Directory, traités plus loin.

## 2.1 Trois modèles, trois questions

| Modèle | Question | Forme | Usage dans ce cours |
|---|---|---|---|
| MITRE ATT&CK | Quel comportement reconnaissable ? | Matrice : tactiques en colonnes, techniques en lignes | Mapper une alerte à une technique |
| Cyber Kill Chain | Où en est la campagne ? | Sept phases en ligne | Situer un cas, sans tout détecter à chaque phase |
| Pyramid of Pain | Quel indicateur coûte cher à changer ? | Six niveaux | Préférer une détection de comportement à un indicateur figé |

Aucun des trois n'écrit la règle. Ils disent ce que la règle doit viser, et ce qu'elle ne doit pas se contenter de viser.

## 2.2 MITRE ATT&CK

**ATT&CK** est une base publique de comportements observés, tenue par MITRE. L'entrée utilisée ici est la matrice Enterprise, côté Windows. Une ligne de cette matrice n'est pas une recette. C'est un nom stable, partagé entre le rédacteur de la règle, l'analyste et le rapport. V3 le dit ainsi : une technique n'est pas un hash. C'est un comportement qu'on peut chercher dans les journaux, et retester.

| Niveau | Question | Exemple |
|---|---|---|
| Tactique | Pourquoi, à cette étape ? | Credential Access : accéder à des secrets |
| Technique | Comment, dans les grandes lignes ? | T1110 — Brute Force |
| Sous-technique | Quelle variante précise ? | T1110.001 — Password Guessing |
| Procédure | Comment un acteur précis s'y prend | Hors du grain de ce chapitre |

La tactique est la colonne. Elle ne se détecte pas toute seule : « Credential Access » recouvre des gestes trop différents pour une seule règle. La technique est le bon grain pour une hypothèse. La sous-technique sert quand les journaux distinguent la variante. Sinon, on s'arrête à la technique et on écrit cette limite dans la règle.

Lire une fiche, pour ce cours, c'est en extraire quatre choses : l'identifiant, la tactique, les sources de données, et une hypothèse. L'hypothèse a la forme : « si ce comportement a lieu sur Windows, alors tel journal le montre ». On ne recopie pas la page MITRE dans le poly. On met le lien.

## 2.3 Les trois cas du cours

Ces cas sont ceux de V9 à V11. Ici, on ne fait que les nommer. L'hypothèse complète, la règle et le triage sont dans le chapitre des cas. Les codes d'événements sont au chapitre 3.

| Cas | Vidéo | Tactique | Technique | Observable principal |
|---|---|---|---|---|
| Essais répétés de mots de passe | V9 | Credential Access | T1110 — Brute Force | Échecs d'authentification regroupés sur un compte |
| Accès à la mémoire du processus LSASS | V10 | Credential Access | T1003.001 — LSASS Memory | Accès au processus, vu par la télémétrie endpoint |
| Session bureau à distance sur un compte à risque | V11 | Lateral Movement | T1021.001 — Remote Desktop Protocol | Ouverture de session de type distant |

Deux limites.

- Le même journal peut servir à deux techniques, et une technique peut exiger deux journaux. Le mapping n'est pas une bijection. Il dit quelle hypothèse la règle prétend couvrir.
- Un vrai positif confirme l'hypothèse de la règle, pas toute la tactique. Dix échecs d'authentification confirment un motif de type T1110. Ils ne disent pas qu'un mot de passe a été trouvé.

Le cas LSASS sera montré plus tard dans un cadre de laboratoire contrôlé. Ce chapitre ne décrit pas comment réaliser cet accès. Il dit seulement ce que la détection est censée nommer.

## 2.4 La Cyber Kill Chain

La **Cyber Kill Chain**, publiée par Lockheed Martin, décrit une intrusion comme une suite de phases. V4 s'en sert pour raconter, pas pour cocher les sept cases sur chaque alerte. Elle est moins granulaire qu'ATT&CK pour écrire une règle.

| Phase | Sens | Place dans les cas du cours |
|---|---|---|
| Reconnaissance | Repérer la cible depuis l'extérieur | Peu de journaux Windows. Hors du lab. |
| Armement | Préparer le moyen d'intrusion | Invisible dans les logs du SOC. |
| Livraison | Faire arriver ce moyen | Hors des trois cas. |
| Exploitation | Utiliser une faille ou un secret faible | Le cas des échecs répétés s'en approche, côté authentification. |
| Installation | Prendre pied sur la machine | Hors périmètre détaillé. |
| Commandement et contrôle | Garder le lien avec la machine | Hors périmètre. |
| Actions sur les objectifs | Lire, se déplacer, emporter | Les cas LSASS et bureau à distance se situent de ce côté : secret, puis mouvement. |

```mermaid
flowchart LR
    R[Reconnaissance] --> A[Armement]
    A --> L[Livraison]
    L --> E[Exploitation]
    E --> I[Installation]
    I --> C[Commandement]
    C --> O[Actions sur les objectifs]
```

La chaîne est linéaire. Une intrusion réelle saute une phase, en recommence une, ou n'a pas de charge préparée à l'avance. Le modèle reste utile parce qu'il empêche une erreur : croire qu'une alerte de premier niveau raconte toute la campagne. Une alerte T1110 dit qu'un compte subit des échecs. Elle ne dit pas d'où venait la reconnaissance, ni ce qui a été fait après un éventuel succès.

Pour le Tier 1, la Kill Chain est un réflexe de limite. On qualifie le comportement vu. On n'invente pas les phases absentes du journal. Détecter plus tôt dans la chaîne est souvent souhaitable, et souvent plus bruyant : un échec d'authentification est précoce, et il est aussi très courant.

## 2.5 La Pyramid of Pain

David Bianco a classé les indicateurs selon la peine qu'ils infligent à quelqu'un qui doit en changer après avoir été détecté. Plus on monte, plus l'indicateur est lié à la façon d'opérer. V4 retient la phrase du cours : détecter une adresse IP fait peu mal. Détecter un **TTP** oblige à changer de méthode.

Un **TTP** réunit la tactique, la technique et la procédure : la manière d'agir, pas un indicateur jetable.

| Niveau | Exemple | Coût pour changer d'indicateur | Place dans ce cours |
|---|---|---|---|
| Empreinte de hachage | Empreinte d'un fichier précis | Très faible | Pas un objectif de règle |
| Adresse IP | Adresse source d'une session | Faible | Contexte de l'alerte, pas son cœur |
| Nom de domaine | Nom utilisé pour joindre un service | Faible à modéré | Hors des trois cas Windows |
| Artefact réseau ou hôte | Ligne de commande stable, clé particulière | Réel | Utile quand le journal la montre |
| Outil | Un programme nommé | Fort, tant que le nom ne change pas | Fragile : le nom se renomme |
| TTP | Essais répétés, accès à LSASS, session distante | Le plus fort | Cible des trois cas |

```mermaid
flowchart BT
    H[Empreinte]
    IP[Adresse IP]
    D[Nom de domaine]
    AR[Artefact]
    O[Outil]
    T[TTP]
    H --> IP --> D --> AR --> O --> T
```

Monter dans la pyramide ne rend pas la règle magique. Un TTP est plus dur à écrire : il faut un journal, une hypothèse et un seuil. Il produit aussi des faux positifs. Un administrateur légitime peut ouvrir une session distante. Le gain est ailleurs. Le jour où l'adresse IP change, la règle sur le comportement tient. La règle sur l'adresse ne tient plus.

Les indicateurs du bas restent utiles en enrichissement. L'adresse est copiée dans l'alerte pour que l'analyste sache d'où vient la session. Elle ne doit pas être la seule condition de la règle.

## 2.6 Le même cas, en bas ou en haut de la pyramide

**Essais de mots de passe.** Une liste d'adresses « méchantes » rate le poste interne, et elle alerte encore longtemps après que l'adresse a été abandonnée. Le TTP est le regroupement d'échecs sur un compte, dans une fenêtre courte.

**Accès à LSASS.** Bloquer le nom d'un outil connu est le niveau « outil ». Un autre nom passe à côté. Le TTP est l'accès au processus qui porte les secrets en mémoire, vu par la télémétrie de la machine, depuis un processus qui n'a pas cette raison d'y accéder.

**Session à distance.** Une adresse d'administration figée dans la règle ignore le poste qui change de réseau. Le TTP est l'ouverture de session distante, en particulier vers un compte qui ne devrait plus ouvrir de session.

Dans les trois cas, la fiche de règle devra contenir la technique ATT&CK, le journal, et la raison pour laquelle l'indicateur choisi n'est pas une simple adresse ou un simple nom de fichier. Cette fiche est au chapitre de la méthode.

## 2.7 Faire tenir les trois modèles sur une alerte

```mermaid
flowchart TB
    subgraph alerte [Une alerte du cours]
        K[Kill Chain : phase probable, ou inconnue]
        M[ATT&CK : tactique et technique visées par la règle]
        P[Pyramide : la condition est un TTP, l'IP est un contexte]
    end
    K --> D[Décision Tier 1]
    M --> D
    P --> D
```

Lecture d'un exemple, sans en faire encore une règle.

- Kill Chain : on est sur des essais d'authentification. On ne sait pas si une phase suivante a eu lieu.
- ATT&CK : la règle vise T1110, tactique Credential Access.
- Pyramide : la condition est le comportement « échecs répétés sur un compte ». L'adresse IP est un champ de contexte.

Si l'une des trois lignes manque, l'alerte est plus faible. Sans technique, le Tier 1 ne sait pas ce qui était visé. Sans limite de phase, il imagine le reste de la campagne. Sans niveau de pyramide, la règle se réduit à un indicateur que le prochain changement rend faux.

Avant d'écrire la règle, quatre questions suffisent : quelle alerte, quels journaux, quelle technique, quel faux positif prévisible.

## 2.8 Pièges

- Appeler « technique » une adresse IP ou un hash. V3 sépare le comportement de l'indicateur jetable.
- Cocher les sept phases de la Kill Chain à partir d'une seule alerte.
- Écrire une règle sur toute une tactique. La tactique est trop large. La technique est le bon grain.
- Croire qu'un mapping ATT&CK prouve l'incident. Il nomme l'hypothèse de la règle.
- Oublier le faux positif prévisible. Un TTP légitime, comme une session d'administrateur, fera aussi matcher la règle.

## 2.9 À retenir

- ATT&CK est le langage commun : tactique, technique, sous-technique.
- La Kill Chain situe. Elle ne se coche pas phase par phase.
- La Pyramid of Pain demande de détecter un TTP. L'adresse IP reste un contexte.
- Les trois cas du cours se mappent sur T1110, T1003.001 et T1021.001.
- On relie l'alerte à la technique avant d'écrire la règle.

Le chapitre 3 donne les journaux Windows et Sysmon qui rendent ces hypothèses observables. Le chapitre 4 transforme l'hypothèse en règle.

## Liens

- Vidéos : V3 (ATT&CK), V4 (Kill Chain et Pyramid of Pain).
- Fiches : T1110, T1003.001, T1021.001 sur `https://attack.mitre.org`.
- David J. Bianco, *The Pyramid of Pain*.
- Lockheed Martin, *Intelligence-Driven Computer Network Defense Informed by Analysis of Adversary Campaigns and Intrusion Kill Chains*.
