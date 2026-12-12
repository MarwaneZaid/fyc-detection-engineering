# Chapitre 1 — SOC et SIEM

## Objectif

Poser les trois objets dont le reste du cours se sert : le **SOC** comme organisation, le **SIEM** comme outil de collecte et de corrélation, l’**alerte** comme sortie d’une règle. Le chapitre fixe aussi les mesures qui disent si une règle tient : volume, faux positifs, délai de détection, délai de décision.

Vidéos de référence : V1 et V2. Public visé : bac+3 / bac+4, sans pratique préalable d’un SOC.

## 1.1 D’où vient le problème

Un SOC qui tourne reçoit plus d’alertes qu’il n’en lit. Une partie correspond à quelque chose. Le reste est du bruit : règle trop large, compte de service mal exclu, champ mal parsé. L’analyste passe la journée à fermer des alertes qu’il connaît déjà, et le signal utile attend.

Le cours part de là. Pas d’un outil à installer. La question, déjà posée en introduction, est de concevoir des détections qu’on peut tester et reprendre, plutôt que d’empiler des règles dont plus personne ne sait pourquoi elles existent.

Le périmètre reste celui du cadrage. Windows et Active Directory, un SIEM lancé en Docker, trois cas, un triage de premier niveau, un mini-rapport. On ne traite pas le multi-cloud, toute la matrice ATT&CK, le SOAR, le threat hunting, ni une réponse à incident complète.

## 1.2 Le SOC est une organisation

Un **SOC** (*Security Operations Center*) surveille, détecte, qualifie, et renvoie vers la suite ce qui le mérite. V1 insiste sur un point qui évite la confusion la plus courante : ce n’est pas une console. Acheter ou installer un SIEM ne crée pas le SOC. Sans personnes et sans façon de travailler, l’outil ne fait qu’accélérer le bruit.

Trois piliers suffisent pour la suite du poly.

| Pilier | Ce qu’on y met | Ce que le cours en fait |
|---|---|---|
| People | Analystes, personnes qui écrivent les règles, réponse à incident | Le Tier 1, et le travail de règle |
| Process | Triage, escalade, retour d’expérience | nothing / consult / escalate, puis le tuning |
| Tech | Collecte, SIEM, tickets | Le lab Docker, au service du process |

La tech vient en dernier dans ce tableau volontairement. Une règle illisible, même sur un bon SIEM, coûte du temps de triage. Une règle simple, sur un lab modeste, s’enseigne.

## 1.3 Les trois niveaux

Le découpage classique sert à savoir qui décide quoi. Le cours s’arrête au premier niveau et à l’écriture des règles. Les deux autres sont nommés pour ne pas les inventer au moment du triage.

| Niveau | Question du jour | Sortie |
|---|---|---|
| Tier 1 | Est-ce que cette alerte mérite une suite, maintenant ? | nothing, consult ou escalate |
| Tier 2 | Que s’est-il passé, et sur quelles machines ? | une lecture un peu plus large, plusieurs sources |
| Tier 3 / IR | Faut-il contenir, et qu’est-ce que la règle doit apprendre ? | hors du détail de ce poly |

Les trois décisions du Tier 1 sont le vocabulaire des exercices et de l’examen.

- **nothing** : l’activité est attendue. On ferme. Le cas typique du lab est un compte de script qui échoue à s’authentifier toutes les nuits.
- **consult** : on n’ouvre pas d’investigation, on demande si c’était prévu. Un administrateur qui enchaîne les sessions peut tomber dans ce cas.
- **escalate** : le comportement ressemble à l’hypothèse de la règle, et rien dans le contexte ne l’explique.

V1 le dit plus court à l’oral : bruit, doute, ou signal fort. C’est la même grille.

Une règle trop large ne produit que des nothing. Une règle qui ne voit pas le journal utile ne produit rien, y compris quand le comportement a eu lieu. Les deux échecs se mesurent, ils ne se devinent pas.

## 1.4 Ce qu’est une alerte

Un événement est une ligne de journal. Une **alerte** est ce que la règle décide de montrer. Elle n’est pas une preuve. C’est une hypothèse opérationnelle : « ceci ressemble à ce que la règle surveille ». Le Tier 1 la confirme, la nuance, ou la jette.

Le cycle utilisé dans le poly :

```
journal → règle → alerte → triage → (mini-rapport si escalate) → retour sur la règle
```

Le retour est la partie que les équipes sautent. Une alerte fermée en nothing, sans modifier le seuil ou l’exclusion, reviendra le lendemain sous le même titre. Le RETEX dont parle l’introduction est exactement ça : les faux positifs nourrissent la règle suivante, ils ne s’accumulent pas dans un dossier clos.

Quand on escalate, la trace écrite du cours est un mini-rapport : ce qui s’est passé, dans quel ordre, quels indicateurs, quoi changer. Ce n’est pas un dossier de réponse à incident.

## 1.5 Le SIEM, et seulement le SIEM

Un **SIEM** (*Security Information and Event Management*) collecte des journaux, les met sous une forme comparable, et exécute des règles. V2 le sépare de la détection elle-même. Le SIEM est l’usine. La détection, c’est le choix de ce qui mérite de devenir une alerte. Confondre les deux mène à juger un cours sur le fait que la console s’ouvre.

Le pipeline qu’on retiendra :

| Étape | Rôle | Dans le lab |
|---|---|---|
| Collecte | Recevoir les événements | Journal Security Windows, Sysmon plus tard |
| Normalisation | Mêmes noms de champs d’une source à l’autre | compte, machine, heure, Event ID |
| Enrichissement | Ajouter un contexte déjà connu | compte de service, poste d’admin |
| Règle | Décider ce qui sort du bruit | échecs groupés sur un même compte |
| Routage | Poser l’alerte devant le Tier 1 | titre lisible, lien vers les événements |

Sans collecte, la technique peut être réelle et invisible. Sans normalisation, une règle écrite pour `user` rate les événements dont le champ s’appelle `TargetUserName`. Sans fenêtre de temps, « plusieurs échecs » ne veut rien dire : trop court, on rate un essai lent ; trop long, on mélange des échecs sans rapport.

Le groupe propose **Wazuh** pour le lab (démarrage Docker, pas de licence, charge tenable à quatre). Elastic reste l’autre option, plus proche de ce qu’on croise en entreprise, plus lourd sur une machine d’étudiant. Le détail du choix est dans `decisions/2026-wazuh-vs-elastic.md`. Les chapitres ne dépendent pas des écrans de l’un ou de l’autre. Les commandes sont dans `docker/` et dans l’exercice 1.

## 1.6 Mesurer, sinon on ne règle rien

Quatre nombres reviennent. Ils sont volontairement opérationnels : on les calcule à partir de ce que le Tier 1 a qualifié, pas à partir d’une « heure de compromission » que le journal ne donne presque jamais.

| Mesure | Lecture retenue ici | Où ça casse |
|---|---|---|
| Volume | Alertes d’une règle sur une période | Un petit volume peut être une règle aveugle |
| Faux positif | Alerte, activité bénigne ou déjà connue | Inutile si personne n’a lu l’alerte |
| Vrai positif | L’activité correspond à l’hypothèse de la règle | Ce n’est pas forcément un incident |
| Faux négatif | Le comportement visé a eu lieu, aucune alerte | On ne le voit qu’avec un test |
| TTD | De l’événement visible jusqu’à l’alerte | Ne dit rien d’avant le premier log |
| TTR | De l’alerte jusqu’à la décision Tier 1 | Pas la fin d’un incident complet |

**TTD** : *Time to Detect*. **TTR** : *Time to Respond*. Ici, « respond » s’arrête à nothing / consult / escalate, et au mini-rapport si on escalade.

Exemple, pour voir le calcul et pas seulement le tableau. Règle : 10 événements 4625 sur le même compte en 10 minutes. Semaine de lab, chiffres posés pour l’exercice : 420 échecs collectés, 36 alertes. Lecture du Tier 1 : 30 viennent du compte `svc-backup`, mot de passe du script faux depuis un changement non reporté ; 6 sont des séries d’essais sur des comptes nominatifs.

Taux de faux positifs : 30 / 36, soit à peu près 83 %. On retire `svc-backup` de la règle. Semaine suivante, même ordre de grandeur de trafic : 7 alertes, 6 qui tiennent, 1 qui ne tient pas. Le taux tombe vers 14 %. Le TTD ne bouge pas : l’alerte part environ deux minutes après le dixième échec. Le TTR baisse parce qu’il y a moins de titres à ouvrir pour rien.

Le chapitre sur le tuning reprendra cet avant / après. Ici il sert à une seule chose : 36 alertes, sans la colonne nothing ou escalate, ne disent pas si la règle est bonne.

## 1.7 Pièges

- Appeler SOC la console qu’on vient d’installer.
- Traiter l’alerte comme un fait établi. C’est l’entrée du triage.
- Ajouter des sources « pour voir », sans règle ni personne pour les lire.
- Annoncer un taux de faux positifs sur un tas d’alertes non ouvertes.
- Prendre le TTR du cours pour la clôture d’un incident.

## Liens

- V1, qu’est-ce qu’un SOC. V2, SIEM.
- Décision d’outil : `decisions/2026-wazuh-vs-elastic.md`.
- Suite : chapitre 2 pour nommer le comportement, chapitre 3 pour les Event ID, chapitre 4 pour la méthode.
