# Chapitre 1 — SOC et SIEM

| | |
|---|---|
| Vidéos | V1 — Qu'est-ce qu'un SOC ? · V2 — SIEM |
| Volume visé | 6 pages |
| Statut | Brouillon, en attente de relecture d'un autre membre |

## Objectif

Définir le **SOC** comme une organisation, le **SIEM** comme l'usine qui transforme des journaux en alertes, et l'**alerte** comme le signal d'une règle. À la fin du chapitre, vous savez aussi mesurer si cette règle est utile : volume, faux positifs, TTD, TTR.

Le cours ne demande aucune expérience préalable en SOC ou en SIEM. Il suppose des bases de réseaux, de Windows, d'Active Directory, de ligne de commande, de Git et de Docker.

## 1.1 Le problème

Un SOC reçoit beaucoup d'alertes. Une grande partie sont des **faux positifs** : l'alerte part, l'activité n'est pas malveillante. L'analyste écarte le bruit. Les signaux utiles attendent.

Le point de départ du cours est celui-ci : trop d'alertes, trop peu de méthode pour les écrire et les trier. Ce chapitre décrit le lieu et l'outil. La méthode vient ensuite.

Le périmètre reste borné : Windows et Active Directory, un SIEM en laboratoire, trois cas, un triage de premier niveau, un mini-rapport. Hors périmètre : le multi-cloud, toute la matrice ATT&CK, le SOAR, le threat hunting, le forensic approfondi, une réponse à incident complète.

## 1.2 Le SOC n'est pas un logiciel

Un **SOC** (*Security Operations Center*) est l'organisation qui surveille le système d'information, détecte les comportements suspects, les qualifie, et transmet ceux qui méritent une suite. On ne l'achète pas. On le construit. V1 retient trois piliers.

| Pilier | Contenu | Dans ce cours |
|---|---|---|
| People | Analystes, detection engineers, incident responders | Le Tier 1 et celui qui écrit la règle |
| Process | Triage, escalade, playbooks, retour d'expérience | Nothing, Consult, Escalate, puis le tuning |
| Tech | Collecte, SIEM, EDR, tickets | Le SIEM du lab, au service du process |

La tech sert le process. L'inverse produit du bruit plus vite. Un SIEM sans personne pour trancher n'est pas un SOC. Un SOC peut être décrit avant d'avoir choisi l'outil.

## 1.3 Les tiers

V1 répartit le quotidien en trois niveaux. Ce cours s'arrête au triage et à l'écriture des règles. Les autres niveaux sont nommés pour situer le travail.

| Tier | Question | Décision ou livrable | Dans ce cours |
|---|---|---|---|
| Tier 1 | Cette alerte mérite-t-elle une suite, maintenant ? | Nothing, Consult ou Escalate | Oui. La procédure détaillée est au chapitre du triage. |
| Tier 2 | Que s'est-il passé, sur quel périmètre ? | Investigation courte, plusieurs sources | Le mini-rapport est montré. L'investigation longue est hors périmètre. |
| Tier 3 / IR | Faut-il contenir, et comment la règle doit-elle changer ? | Containment, retour vers les règles | Nommé comme dans V1. La réponse à incident complète et le forensic ne sont pas enseignés. |

Les trois mots du Tier 1 reviennent dans tout le cours.

- **Nothing.** L'alerte est attendue. On la ferme. Exemple : un compte de supervision qui échoue à s'authentifier chaque nuit.
- **Consult.** On demande un avis, sans ouvrir d'investigation. Exemple : un administrateur a ouvert beaucoup de sessions, et on veut confirmer que c'était prévu.
- **Escalate.** Le comportement ressemble à l'hypothèse de la règle, et le contexte ne l'explique pas.

À l'oral, V1 dit la même chose en trois images : bruit, doute, signal fort.

## 1.4 Cycle de vie d'une alerte

Une **alerte** n'est pas un événement. L'événement est une ligne de journal. L'alerte est le signal produit quand une règle estime que ce journal mérite attention. Ce n'est ni une preuve ni une condamnation. C'est une hypothèse opérationnelle.

```mermaid
flowchart LR
    A[Journal] --> B[Règle]
    B --> C[Alerte]
    C --> D[Triage Tier 1]
    D --> E[Nothing]
    D --> F[Consult]
    D --> G[Escalate]
    G --> H[Mini-rapport]
    E --> I[Retour sur la règle]
    F --> I
    H --> I
    I --> B
```

1. **Le journal existe.** Windows écrit, par exemple, un échec d'authentification. Sans collecte, le SOC ne le voit pas.
2. **La règle regarde.** Elle cherche un motif sur une fenêtre de temps. Le motif vient d'une hypothèse, pas d'une liste d'adresses IP.
3. **L'alerte est créée.** Elle porte l'heure, le compte, la machine, la règle, et le lien vers les événements.
4. **Le Tier 1 tranche.** Nothing, Consult ou Escalate. La raison tient en quelques lignes.
5. **La suite reste courte.** Escalate débouche sur un mini-rapport : résumé, chronologie, indicateurs, recommandations.
6. **La règle revient à l'atelier.** Les Nothing répétés disent que le seuil ou l'exclusion est mauvais. C'est le tuning. V1 appelle cette boucle detect, puis learn.

Une alerte fermée sans retour sur la règle reviendra le lendemain, identique.

## 1.5 Le SIEM

Un **SIEM** (*Security Information and Event Management*) n'est pas la détection. C'est l'usine qui transforme des journaux en alertes. V2 retient le pipeline suivant.

| Étape | Rôle | Exemple dans le lab |
|---|---|---|
| Collecte | Recevoir les événements | Journal de sécurité Windows, plus tard Sysmon |
| Normalisation | Donner les mêmes noms de champs à des sources différentes | Compte, machine, heure, code d'événement |
| Enrichissement | Ajouter un contexte déjà connu | Compte de service, machine d'administration |
| Règles | Décider ce qui mérite une alerte | Plusieurs échecs du même compte dans une fenêtre courte |
| Routage | Mettre l'alerte devant le Tier 1 | Une alerte lisible, pas une simple ligne de log |

Le SIEM applique une règle écrite par un humain. Si la règle dit « dix échecs en dix minutes », il comptera. Il ne saura pas si le compte est un compte de test. Notre métier, dans ce cours, est de concevoir ce qui mérite de devenir une alerte.

La décision de groupe propose **Wazuh** pour le laboratoire : cold start Docker, coût nul, charge tenue par quatre étudiants. **Elastic** reste l'alternative de marché, citée ici, pas imposée comme lab. La validation mentor est suivie dans `decisions/2026-wazuh-vs-elastic.md`. Les commandes de démarrage vivent dans `docker/` et dans l'exercice 1.

```mermaid
flowchart TB
    subgraph sources [Sources]
        W[Journal de sécurité Windows]
        S[Sysmon]
    end
    subgraph siem [SIEM]
        C[Collecte]
        N[Normalisation]
        E[Enrichissement]
        R[Règles]
        A[Alerte routée]
    end
    W --> C
    S --> C
    C --> N --> E --> R --> A
    A --> T[Triage Tier 1]
```

Quatre conséquences.

- Ce qui n'est pas collecté n'existe pas pour la détection.
- La règle s'écrit sur des champs stables. Sans normalisation, un champ `user` rate un événement dont le champ s'appelle `TargetUserName`.
- La corrélation a une fenêtre. Trop courte, on rate un essai lent. Trop longue, on mélange des échecs sans rapport.
- L'alerte doit être lisible : compte, machine, règle, nombre d'événements. Un titre opaque allonge le temps de triage.

## 1.6 Les métriques

Le volume ne dit pas si une règle est bonne. On mesure pour décider de la garder, de l'exclure ou de la resserrer. Les définitions ci-dessous sont opérationnelles. Elles ne prétendent pas dater « le moment exact de la compromission », que le journal ne donne en général pas.

| Métrique | Définition dans ce cours | Limite |
|---|---|---|
| Volume | Nombre d'alertes d'une règle sur une période | Un volume faible peut cacher une règle qui ne voit rien |
| Faux positif (FP) | Alerte sur une activité bénigne ou attendue | Il faut que quelqu'un ait qualifié l'alerte |
| Vrai positif (TP) | Alerte dont l'activité correspond à l'hypothèse de la règle | Un TP n'est pas forcément un incident grave |
| Taux de FP | FP / (FP + TP) parmi les alertes qualifiées | Inutilisable si presque rien n'a été qualifié |
| Faux négatif (FN) | Le comportement visé a eu lieu, aucune alerte | Invisible sans test ou constat externe |
| TTD | Délai entre l'événement observable et l'alerte | Ne mesure pas ce qui s'est passé avant le premier journal |
| TTR | Délai entre l'alerte et la décision du Tier 1 | Ici, ce n'est pas la fin d'une réponse à incident complète |

**TTD** signifie *Time to Detect*. **TTR** signifie *Time to Respond*. Dans ce cours, la réponse s'arrête à la décision de triage et, si besoin, au mini-rapport.

### Exemple chiffré

Les chiffres sont fictifs. Ils servent à calculer.

Une règle compte les échecs d'authentification Windows sur un même compte. Seuil de départ : 10 échecs en 10 minutes. Sur une semaine de lab : 420 événements d'échec, 36 alertes, dont 30 faux positifs et 6 vrais positifs après qualification.

Le taux de faux positifs est 30 / 36, soit environ 83 %. Les 30 faux positifs viennent d'un compte de supervision dont le mot de passe enregistré est faux. On l'exclut. La semaine suivante, à trafic comparable : 7 alertes, dont 6 vrais positifs et 1 faux positif. Le taux passe d'environ 83 % à environ 14 %. Le TTD ne change pas : l'alerte part encore deux minutes après le dixième échec. Le TTR baisse, parce que l'analyste ouvre moins d'alertes inutiles.

Cet avant / après est la mesure que le chapitre sur le tuning généralisera. Ici, il montre qu'un volume sans qualification ne veut rien dire.

## 1.7 Pièges

- Appeler « SOC » une console qu'on a installée. Sans gens et sans process, l'outil accélère le bruit.
- Traiter l'alerte comme une preuve. C'est une hypothèse à qualifier.
- Ajouter des sources sans règle lisible. Plus de journaux, sans triage, augmente le volume.
- Annoncer un taux de faux positifs sur des alertes que personne n'a lues.
- Confondre le TTR de ce cours avec la clôture d'un incident complet.

## 1.8 À retenir

- Le SOC est une organisation : people, process, tech.
- Le Tier 1 décide Nothing, Consult ou Escalate.
- Le SIEM est le pipeline journal, normalisation, enrichissement, règle, alerte.
- Le lab proposé est Wazuh. Elastic est l'alternative de marché.
- Volume, taux de FP, TTD et TTR se calculent sur des alertes qualifiées.

Le chapitre 2 donne le vocabulaire du comportement que la règle est censée voir. Le chapitre 3 donne les codes d'événements. Le chapitre 4 donne la méthode qui produit la règle.

## Liens

- Vidéos : V1 (SOC), V2 (SIEM).
- Décision d'outil : `decisions/2026-wazuh-vs-elastic.md`.
- Lab : `docker/`, exercice 1.
