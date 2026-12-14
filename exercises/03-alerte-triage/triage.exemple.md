# Exemple de forme (autre alerte, ne pas copier les décisions)

## Alerte d'exemple — 3 échecs de connexion sur un poste

```text
Faits : 3×4625 pour jdupont depuis WS-014 (10.0.2.14), sur 2 minutes, à 09:12 ; aucun 4624 ensuite
Contexte : compte humain, poste habituel de l'utilisateur, début de journée, baseline : 1 à 2 échecs par semaine
Hypothèse attaquant : faible — volume très bas, source interne habituelle
ATT&CK : aucune technique claire à ce stade (T1110 seulement si le volume monte)
Décision : NOTHING
Pourquoi : 3 échecs isolés, source habituelle, aucun succès suspect ensuite ; typique d'une faute de frappe ou d'un mot de passe changé
Ce que tu ferais juste après : noter l'alerte comme faux positif, vérifier dans 24 h si la source revient avec un volume plus élevé
```

## Alertes 1 à 3 de l'exercice

Même canevas. Voir `corrige.md` après ton rendu.
