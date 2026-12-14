# V8 — Écrire une règle

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #8
- **Poly lié** : Chap.4 Méthode et règles
- **Message clé** : Une règle écrite, c'est une hypothèse devenue testable : titre, ATT&CK, logique, faux positifs connus, test.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:40 — Sigma : une règle, plusieurs SIEM

**À l'écran** : Un fichier Sigma, avec trois flèches vers Wazuh, Elastic, Splunk.

**Texte à dire** :

Dans le cours, on écrit les règles en Sigma. Sigma est un format de règle, en YAML, indépendant du SIEM. Tu l’écris une fois, et un outil de conversion la traduit dans le langage de ton SIEM. Pour notre lab Wazuh, on convertit vers une requête OpenSearch, la base de l’indexer de Wazuh.

## 0:40 → 2:20 — Anatomie d’une règle Sigma

**À l'écran** : La règle win_lsass_access.yml à l’écran, chaque bloc surligné quand on en parle.

**Texte à dire** :

Regardons la règle LSASS du dépôt.

Le titre et la description disent pourquoi elle existe. L’identifiant est un UUID, un code unique. Les tags relient la règle à Mitre Attack : la tactic, et la technique T mille trois point zéro zéro un.

Le logsource dit où chercher : ici, les accès entre processus de Windows. Le bloc detection est le cœur : une sélection, des conditions sur les champs, et un filtre qui exclut les cas normaux connus, comme l’antivirus. La ligne condition combine le tout.

Enfin les faux positifs connus, et le niveau de gravité.

Chaque pièce répond à une question d’analyste : pourquoi, quoi chercher, où, et qu’est-ce qui est normal.

## 2:20 → 3:00 — Valider avant la pull request

**À l'écran** : Terminal : sigma check, puis sigma convert.

**Texte à dire** :

Avant chaque pull request, deux commandes. Sigma check valide la syntaxe. Sigma convert montre la requête finale. Si la règle ne passe pas ces deux tests, elle n’est pas prête. Prochaine vidéo : le premier cas, le brute force.

**Commandes à montrer** :

```bash
sigma check rules/*.yml
sigma convert -t opensearch_lucene -p rules/pipelines/wazuh-windows.yml -s rules/win_lsass_access.yml
```

Voir `rules/README.md` (installation de sigma-cli, limites de la conversion vers Wazuh).

---

## Checklist avant envoi au relecteur

- [ ] sigma check passe sans erreur sur rules/*.yml
- [ ] Pipeline Wazuh validé sur une vraie alerte du lab (#36)
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V8/`

_Mots dans le script : ~206 (≈ 1.6 min à 130 mots/min)._
