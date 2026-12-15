# Quiz par vidéo (Moodle)

| Fichier | Contenu |
|---|---|
| `quiz_videos.md` | Les 62 questions (V1 à V14), avec la bonne réponse et une explication d'une ligne |
| `moodle_quiz.gift` | Les mêmes questions au format GIFT, une catégorie par vidéo (`FYC/V1` … `FYC/V14`) |

- QCM à réponse unique, 4 options, 4 ou 5 questions par vidéo (V1 à V4, V12 et V14 : 5 ; les autres : 4).
- Chaque question vient uniquement de la narration de la vidéo (sous-titres `videos/Vn/*.srt`). Si une vidéo est réécrite ou étoffée (V5 à V11, V13), relire son quiz.
- Le quiz n'est pas noté dans l'examen final : c'est un auto-test après chaque vidéo.

## Importer dans Moodle

1. Dans le cours Moodle : **Plus → Banque de questions → Importer** (selon la version : **Administration du cours → Banque de questions → Importer**).
2. Format : **GIFT**.
3. Options générales : cocher **« Obtenir la catégorie à partir du fichier »** (les lignes `$CATEGORY: FYC/Vn` créent les 14 sous-catégories).
4. Déposer `moodle_quiz.gift` (encodage UTF-8), puis **Importer**. Moodle affiche les 62 questions importées : vérifier le total, puis **Continuer**.

## Créer un test par vidéo

1. Ajouter une activité **Test** juste après la vidéo Vn (ex. « Quiz V9 — Brute force »).
2. **Modifier le test → Ajouter → depuis la banque de questions →** catégorie `FYC/Vn` → tout sélectionner.
3. Réglages conseillés :
   - **Mélanger les réponses** : oui (les bonnes réponses ne sont pas toujours à la même place dans le fichier, mais autant mélanger).
   - **Comportement** : feedback immédiat (l'explication s'affiche après chaque réponse : c'est le feedback général des questions).
   - **Tentatives** : illimitées ou 2 ; note = meilleure tentative.
   - **Revue** : afficher la bonne réponse et le feedback général après la tentative.

## Modifier ou ajouter une question

Syntaxe GIFT d'une question :

```text
::FYC-V9-Q1::Texte de la question \: avec deux-points échappé {
	=Bonne réponse
	~Mauvaise réponse
	~Mauvaise réponse
	~Mauvaise réponse
	####Explication affichée après la réponse
}
```

Les caractères `~ = # { } :` doivent être échappés par une barre oblique inverse (`\:`, `\=`, …) dans le texte des questions et des réponses. Mettre à jour `quiz_videos.md` en même temps pour garder les deux fichiers identiques.
