# Chapitre 2 — ATT&CK, Kill Chain, Pyramid of Pain

## Objectif

Donner le vocabulaire qui relie une alerte à un comportement, pas à une adresse IP. À la fin du chapitre, on sait lire une entrée ATT&CK au grain qui sert à écrire une règle, situer un cas dans la Kill Chain sans en remplir toutes les cases, et dire pourquoi le cours vise un TTP.

Vidéos de référence : V3 et V4. La matrice n’est pas couverte en entier. Elle sert à nommer les trois cas Windows / Active Directory du cours.

## 2.1 Trois modèles, pas trois synonymes

On les mélange souvent dans une même phrase (« on a mappé l’IP sur la kill chain »). Ils ne répondent pas à la même question.

| Modèle | Question | À quoi il sert ici |
|---|---|---|
| MITRE ATT&CK | Quel comportement, et dans les logs de quoi ? | Nommer l’hypothèse d’une règle |
| Cyber Kill Chain | Où en est-on dans une campagne, si on le sait ? | Ne pas raconter les phases qu’on n’a pas vues |
| Pyramid of Pain | Qu’est-ce qui coûte cher à changer une fois détecté ? | Éviter une règle qui meurt au premier changement d’IP |

Aucun des trois n’écrit la règle. Le chapitre 4 s’en charge. Ici on fixe ce que la règle a le droit de prétendre couvrir.

## 2.2 ATT&CK, au grain d’une règle

**ATT&CK** est le catalogue public tenu par MITRE, côté Enterprise pour ce cours, et Windows pour les cas. Une fiche n’est pas un mode opératoire à rejouer. C’est un nom stable, le même dans la règle, dans l’alerte et dans le rapport. V3 le formule ainsi : une technique n’est pas un hash. C’est un comportement qu’on peut chercher, puis retester.

| Grain | Question | Exemple du cours |
|---|---|---|
| Tactique | Dans quel but, à cette étape ? | Credential Access |
| Technique | Quel geste, en général ? | T1110 Brute Force |
| Sous-technique | Quelle variante, si les logs la séparent ? | T1110.001 Password Guessing |

La tactique est trop large pour une règle. Credential Access couvre des gestes qui n’ont ni les mêmes journaux ni les mêmes faux positifs. La technique est le bon niveau pour une hypothèse. La sous-technique seulement quand le journal distingue vraiment la variante. Sinon on s’arrête à la technique, et on l’écrit dans les limites de la règle plutôt que de laisser croire qu’on couvre toute la fiche.

Lire une page ATT&CK, pour ce poly, c’est en sortir quatre choses et passer à la suite : l’identifiant, la tactique, les sources de données citées, une phrase d’hypothèse. La phrase a une forme simple. Si le comportement a lieu sur Windows, tel journal le montre. On met le lien vers la fiche. On ne la recopie pas.

## 2.3 Les trois cas, nommés et pas plus

Le détail des règles est au chapitre 5, les Event ID au chapitre 3. Le mapping de départ :

| Cas | Vidéo | Tactique | Technique | Ce qu’on regarde |
|---|---|---|---|---|
| Essais de mots de passe groupés | V9 | Credential Access | T1110 | 4625 répétés sur un compte |
| Accès au processus LSASS | V10 | Credential Access | T1003.001 | accès processus, télémétrie endpoint |
| Session bureau à distance sur un compte qui ne devrait plus | V11 | Lateral Movement | T1021.001 | ouverture de session de type distant |

Deux limites, parce qu’elles reviennent à l’examen.

Le mapping n’est pas une bijection. Un même Event ID peut alimenter deux techniques, et une technique peut exiger deux journaux. La ligne du tableau dit ce que la règle prétend voir, pas tout ce que l’attaquant a pu faire autour.

Un vrai positif valide l’hypothèse, pas la tactique entière. Dix 4625 groupés collent à T1110. Ils ne disent pas qu’un mot de passe a été trouvé, ni qu’une session a suivi. Ça, c’est un 4624, et c’est une autre question de triage.

## 2.4 Kill Chain : situer, pas cocher

La **Cyber Kill Chain** (Lockheed Martin) aligne une intrusion en sept temps : reconnaissance, armement, livraison, exploitation, installation, commandement, actions sur les objectifs. V4 s’en sert comme récit. Pour écrire une règle, ATT&CK est plus fin. La chaîne reste utile le jour où une alerte donne envie de remplir les cases manquantes.

Sur les cas du cours, la plupart des phases ne sont pas dans les journaux du lab.

- Reconnaissance, armement, livraison : peu ou pas de trace Windows côté SOC. Hors des trois cas.
- Exploitation : les échecs d’authentification s’en rapprochent, sans qu’on sache si quelque chose a « marché ».
- Installation, commandement : hors périmètre.
- Actions sur les objectifs : c’est plutôt là que se lisent l’accès à LSASS et le mouvement par bureau à distance. Secret d’un côté, déplacement de l’autre.

```
reconnaissance → armement → livraison → exploitation → installation → commandement → actions
```

Une alerte T1110 dit qu’un compte encaisse des échecs. Elle ne dit pas d’où venait un repérage, ni ce qui a été fait après un éventuel succès. Pour le Tier 1, la bonne habitude est de qualifier le comportement vu et de laisser vides les phases absentes du journal. Les remplir « pour que le rapport soit complet » est exactement le piège.

Détecter tôt, par exemple sur des échecs, est souvent ce qu’on veut. C’est aussi là que le volume est le pire, parce que les échecs légitimes sont nombreux. La Kill Chain ne tranche pas ce compromis. Elle le situe.

## 2.5 Pyramid of Pain

David Bianco classe les indicateurs selon ce qu’il en coûte de les changer après avoir été vu. Plus on monte, plus on touche à la manière de faire, pas à un détail jetable. V4 résume le choix du cours en une opposition : une adresse IP se remplace, un **TTP** oblige à changer de façon d’opérer.

Un TTP, ici, c’est la tactique plus la technique plus la manière concrète. Pas un hash, pas une IP.

| Niveau | Exemple | Si on ne bloque que ça |
|---|---|---|
| Hash | empreinte d’un fichier | un octet modifié suffit |
| Adresse IP | source d’une session | elle change, ou elle est partagée |
| Nom de domaine | service joint | hors des trois cas Windows |
| Artefact | ligne de commande stable, clé précise | tient tant que le détail ne bouge pas |
| Outil | un binaire nommé | le nom se change |
| TTP | échecs groupés, accès LSASS, session distante | il faut changer de geste |

Le haut de la pyramide n’est pas « mieux » au sens magique. Un TTP est plus long à écrire : il faut le journal, l’hypothèse, le seuil, et il produit des faux positifs. Un administrateur ouvre des sessions distantes pour son travail. Le gain est ailleurs. Le jour où l’adresse change, la règle sur le comportement tourne encore. La règle sur l’adresse, non.

Les indicateurs du bas ne sont pas interdits. Ils servent de contexte dans l’alerte. L’IP source aide le Tier 1 à voir d’où vient la session. Elle ne devrait pas être la seule condition qui fait partir l’alerte.

Même cas, deux rédactions.

Pour les essais de mots de passe, une liste d’adresses « connues mauvaises » rate le poste interne et continue d’alerter longtemps après que l’adresse a été abandonnée. La version retenue est le regroupement d’échecs sur un compte, dans une fenêtre courte. L’adresse reste un champ du résultat.

Pour LSASS, bloquer le nom d’un outil connu tombe au niveau « outil ». Un autre nom passe. Ce qu’on cherche à nommer est l’accès au processus qui détient des secrets en mémoire, vu par la télémétrie de la machine, depuis un processus qui n’a pas de raison d’y toucher. Le lab montrera ce cas plus tard, dans un cadre limité. La règle et le test ne sont pas dans ce chapitre.

Pour le bureau à distance, une adresse d’administration écrite en dur ignore le poste qui change de réseau. Le comportement est l’ouverture de session distante, surtout vers un compte qui ne devrait plus en ouvrir. Le compte et le type de session portent la règle.

La fiche du chapitre 4 devra donc contenir la technique, le journal, et une ligne sur ce que la règle ne fait pas (elle ne traque pas une IP, elle ne couvre pas toute la tactique).

## 2.6 Les trois lignes d’une alerte

Sur une alerte du cours, on doit pouvoir écrire trois lignes courtes, pas trois paragraphes.

1. Kill Chain : phase plausible, ou « non vu dans les logs ».
2. ATT&CK : technique visée par la règle, avec l’identifiant.
3. Pyramide : la condition est un comportement ; l’IP, le hash ou le nom de fichier sont du contexte.

Exemple, toujours sur les échecs, sans en faire la règle définitive. Phase : essais d’authentification, suite inconnue. Technique : T1110, Credential Access. Condition : échecs groupés sur un compte. L’adresse est copiée pour le triage.

S’il manque la technique, le Tier 1 ne sait pas ce qui était visé. S’il manque la limite de phase, le rapport invente la campagne. Si la condition est une IP, la règle est déjà périmée au prochain changement.

Avant d’écrire, quatre questions, les mêmes que pour l’exercice 2 : quelle alerte, quels logs, quelle technique, quel faux positif on voit venir.

## 2.7 Pièges

- Appeler « technique ATT&CK » une adresse ou un hash.
- Compléter les sept phases à partir d’une seule alerte, pour que la frise soit pleine.
- Écrire une règle au niveau de la tactique. Le grain est la technique.
- Prendre un mapping pour une preuve d’incident.
- Oublier le faux positif évident. Une session d’administrateur fera matcher une règle de bureau à distance.

## Liens

- V3, ATT&CK. V4, Kill Chain et Pyramid of Pain.
- Fiches utilisées : [T1110](https://attack.mitre.org/techniques/T1110/), [T1003.001](https://attack.mitre.org/techniques/T1003/001/), [T1021.001](https://attack.mitre.org/techniques/T1021/001/).
- Bianco, *The Pyramid of Pain*. Lockheed Martin, papier sur la Kill Chain (2011).
- Suite : chapitre 3 (journaux), chapitre 4 (hypothèse et règle).
