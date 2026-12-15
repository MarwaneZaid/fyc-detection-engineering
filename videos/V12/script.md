# V12 — Tuning et faux positifs

- **Auteur / tournage** : Victor Tassart
- **Durée cible** : 8 min
- **Tournage avant le** : 04/01/2027
- **Relu par** : Marwane
- **Poly lié** : Chap.6 Tuning
- **Message clé** : Savoir tuner une règle sans casser la couverture.

> Texte à dire en voix off / face caméra. Rythme : environ 130 mots par minute. Les timecodes viennent de l'Excel du projet.

## 0:00 → 1:00 — Une règle bruyante tue le SOC

**À l'écran** : Titre. Compteur d'alertes qui monte, puis une icône d'analyste qui ferme la fenêtre.

**Texte à dire** :

Bonjour, c'est Victor. Imagine une règle qui sonne toutes les cinq minutes. Au début, l'analyste la regarde. Après une semaine, il l'ignore. Après un mois, il la désactive. Pire : il ignore aussi les vraies alertes.

Une règle bruyante tue le SOC. Dans un SOC, le temps de l'analyste est limité, et chaque fausse alerte lui en prend.

Écrire une règle ne suffit pas : il faut la régler. Ça s'appelle le tuning. Dans cette vidéo, on voit comment le faire proprement, sans perdre la couverture.

## 1:00 → 2:30 — Faux positifs, faux négatifs, précision

**À l'écran** : Tableau 2x2 : vrai positif, faux positif, faux négatif, vrai négatif. Puis la formule : précision = VP / (VP + FP).

**Texte à dire** :

Quatre mots à connaître.

Vrai positif : l'alerte sonne et c'est une vraie attaque.

Faux positif : l'alerte sonne, mais tout est normal. Par exemple, un utilisateur qui se trompe de mot de passe.

Faux négatif : une vraie attaque, mais aucune alerte. C'est le plus dangereux, car personne ne le voit.

Vrai négatif : rien ne sonne et tout est normal.

Avec ça, on calcule la précision : les vrais positifs divisés par toutes les alertes, c'est-à-dire vrais positifs plus faux positifs. Si sur cent alertes, vingt sont vraies, la précision est de vingt pour cent.

Il y a aussi le rappel : combien de vraies attaques on détecte, sur toutes celles qui existent.

Le tuning cherche un équilibre : moins de faux positifs, sans créer de faux négatifs. Si tu règles trop fort, tu n'as plus de bruit, mais tu es aveugle.

## 2:30 → 4:30 — La méthode de tuning : baseline, allowlist, seuils

**À l'écran** : Trois cartes : 1 Baseline, 2 Allowlist, 3 Seuils. Puis le fichier local_rules.xml de Wazuh avec la règle avant/après.

**Texte à dire** :

La méthode de tuning se fait avec trois leviers.

Premier levier : la baseline. Avant de changer quoi que ce soit, on observe ce qui est normal. Combien d'échecs de connexion par heure, par compte, par machine ? Sans baseline, on règle au hasard.

Deuxième levier : la liste d'exceptions, ou allowlist. On exclut un comportement normal connu. Par exemple, le compte de service de sauvegarde qui échoue à se connecter chaque nuit à deux heures, ou le scanner de vulnérabilités du service informatique. Attention : une exception doit être précise. On exclut un compte sur une machine, pas tout un réseau. Et on la documente : qui l'a demandée, pourquoi, et jusqu'à quand.

Troisième levier : les seuils. Par exemple, la règle brute force sonne à cinq échecs en cinq minutes. Trop de bruit ? On passe à dix échecs en cinq minutes. On peut aussi changer la fenêtre de temps ou regrouper par adresse IP source.

On change une seule chose à la fois. Sinon, on ne sait pas ce qui a marché. Et on note chaque changement dans le dépôt GitHub, avec une pull request. Comme ça, tout est versionné et on peut revenir en arrière.

**Commandes à montrer** :

```xml
<!-- /var/ossec/etc/rules/local_rules.xml -->
<group name="local,windows,">

  <!-- Seuil : 10 échecs en 5 min depuis la même IP -->
  <rule id="100100" level="10" frequency="10" timeframe="300">
    <if_matched_sid>60122</if_matched_sid>
    <same_field>win.eventdata.ipAddress</same_field>
    <description>Brute force : 10 échecs de connexion en 5 min depuis la même IP</description>
    <mitre><id>T1110</id></mitre>
  </rule>

  <!-- Allowlist précise : compte de service de sauvegarde -->
  <rule id="100101" level="0">
    <if_sid>60122</if_sid>
    <field name="win.eventdata.targetUserName">^svc_backup$</field>
    <description>Exception documentée : échecs du compte svc_backup (voir PR)</description>
  </rule>

</group>
```

```bash
# 1. vérifier la syntaxe des règles
docker compose exec wazuh.manager /var/ossec/bin/wazuh-analysisd -t
# 2. redémarrer le manager pour charger local_rules.xml
docker compose restart wazuh.manager
```

> À tester dans le lab avant le tournage. Vérifié dans les règles Wazuh 4.9.0 : l'ID 60122 = « Logon Failure - Unknown user or bad password » (4625), et les champs s'écrivent `win.eventdata.ipAddress` et `win.eventdata.targetUserName`. Wazuh a déjà une règle 60204 « Multiple Windows Logon Failures » (même IP) : en production, on la règle avec `overwrite="yes"` au lieu d'en créer une nouvelle ; ici, la règle 100100 est un exemple pédagogique. Testé le 2026-12-15 dans le lab Wazuh 4.9.0 avec `wazuh-logtest` : 12 échecs 4625 de la même IP → la règle 100100 sonne au 10e (niveau 10) ; avec le compte `svc_backup` (l'exemple des fichiers du cours), la règle 100101 prend la main (niveau 0) et 100100 ne sonne jamais pour ce compte. L'exception est donc bien prise en compte par la règle de seuil. Attention : dans `wazuh-logtest` il faut d'abord déclarer le décodeur de test décrit dans `docker/README.md`, sinon les règles Windows 60xxx ne se déclenchent pas. Les alertes de logtest ne sont pas écrites dans `alerts.json` : la commande de comptage ci-dessous ne compte que de vrais événements. Non vérifié : la règle native 60204 (8 échecs en 240 s) n'a pas sonné dans logtest avec 9 événements identiques.

## 4:30 → 6:00 — Mesurer avant / après

**À l'écran** : Courbe ou barres : alertes par semaine avant (340) et après (35). Tableau : alertes, vraies alertes, précision. Terminal avec la commande de comptage.

**Texte à dire** :

Après chaque changement, on mesure. Avant et après, sur la même durée. Par exemple sept jours. On compte trois choses : le nombre d'alertes, le nombre de vraies alertes, et la précision.

Dans le lab Wazuh, je compte les alertes d'une règle avec cette commande, dans le conteneur du manager. Elle est à l'écran. (Les noms de conteneur et de service viennent de la stack officielle, option A du `docker/README.md`.)

Prenons un exemple fictif, avec des chiffres inventés pour l'illustration. Avant : trois cent quarante alertes par semaine, dont douze vraies. La précision est d'environ trois et demi pour cent.

Après le tuning : trente-cinq alertes, dont onze vraies. La précision monte à environ trente et un pour cent.

On a divisé le bruit par dix, et on garde presque toutes les vraies alertes. Mais il en manque une. On regarde pourquoi.

Et on vérifie qu'on n'a pas perdu de couverture : on relance la simulation du lab, et l'alerte doit encore sonner.

**Commandes à montrer** :

```bash
docker compose exec wazuh.manager bash
# remplacer 60122 / 100100 par l'ID de la règle à mesurer
grep -c '"id":"100100"' /var/ossec/logs/alerts/alerts.json
```

## 6:00 → 7:40 — Quand retirer une règle

**À l'écran** : Arbre de décision simple : « bruyante après tuning ? », « autre règle sur la même technique ? », puis « désactiver et noter la raison ».

**Texte à dire** :

Dernier point : quand faut-il retirer une règle ?

Si, après tuning, elle fait encore beaucoup de bruit et ne trouve presque jamais de vraie attaque, ou si elle ne sert plus parce que le système a changé, on la désactive.

Mais on ne la supprime pas en silence. On note la raison et la date. Et on regarde si une autre règle couvre la même technique ATT&CK. Retirer une règle sans remplaçante, c'est créer un angle mort.

Autre option : la garder avec une faible gravité, pour les enquêtes, sans alerte pour l'analyste.

Une règle n'est jamais finie. Chaque mois, on regarde les règles les plus bruyantes et celles qui n'ont jamais sonné. Une règle qui n'a jamais sonné n'est pas forcément mauvaise, mais il faut la tester pour vérifier qu'elle marche encore.

## 7:40 → 8:00 — Takeaway

**À l'écran** : Trois mots : Mesurer · Changer une chose · Mesurer.

**Texte à dire** :

Pour résumer : mesure avant, change une seule chose, mesure après. Une bonne règle est une règle que l'analyste lit encore.

Prochaine vidéo : le triage Tier 1.

---

## Checklist avant envoi au relecteur

- [ ] Script relu à voix haute avec un chrono (cible : 7 min 30 à 8 min max)
- [ ] Commandes testées dans le lab avant le tournage
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] Vidéo tournée, montée, exportée en MP4
- [ ] Sous-titres SRT recalés sur la vraie voix (le SRT fourni est un brouillon)
- [ ] Relecture par un autre membre faite
- [ ] Section du poly en brouillon sous 7 jours
- [ ] Fichiers déposés dans videos/ (script + srt + mp4)

_Mots dans le script : 754 (≈ 5.8 min à 130 mots/min, recompté à la revue du 2026-12-15)._
