# Corrigé — Examen

## A (8 points)

1. **(2)** Un SOC est une organisation (people / process / tech). L'outil (SIEM, EDR…) n'est qu'un moyen : sans gens ni process, il ne fait qu'accélérer le bruit. *1 pt organisation + 3 piliers, 1 pt l'outil est un moyen.*
2. **(2)** Tactic = le pourquoi (but à une étape, ex. Credential Access). Technique = le comment (ex. T1110 Brute Force). Procedure = le détail concret chez un acteur (outil, commande, ordre). *0,5 pt par définition correcte, 0,5 pt pour un exemple cohérent.*
3. **(2)** Prioriser ce qui coûte cher à l'attaquant : détecter un comportement (haut de la pyramide, TTP) vaut mieux que bloquer un IOC jetable (hash, IP). Les IOC restent utiles en complément. *1 pt idée de priorité, 1 pt exemple.*
4. **(2)** Nothing / consult / escalate, avec une justification écrite. *Les 3 décisions : 1,5 pt ; justification : 0,5 pt.*

## B (8 points)

1. **(3)** T1110 Brute Force (tactic Credential Access) ; T1003.001 OS Credential Dumping : LSASS Memory (Credential Access). Acceptés en plus : T1078 Valid Accounts (le 4624 après la rafale), et l'exécution de l'outil `mimikatz.exe` (tactic Execution). *1,5 pt par technique principale ; pas de point négatif pour T1078.*
2. **(2)** `win_bruteforce_4625` : la corrélation sonne dès 10 échecs depuis la même IP en 5 minutes, avant la fin des 25 échecs. Puis `win_lsass_access` (Sysmon 10, `GrantedAccess` `0x1410`). *1 pt la bonne règle en premier, 1 pt la justification.*
3. **(3)** **ESCALATE.** Justification attendue (5 lignes) : rafale d'échecs depuis une même IP, puis succès (le mot de passe a peut-être été trouvé), puis outil de dump connu et accès à LSASS : enchaînement cohérent d'un vol d'identifiants. Compte potentiellement compromis : escalade au Tier 2 / réponse à incident. *1 pt décision, 1,5 pt faits et enchaînement, 0,5 pt prochaine action.*

## C (4 points)

Attendu en 15–20 lignes : hypothèse claire, logs nommés, faux positifs, test lab. Pas de prose vide. *1 pt par élément : hypothèse, logs, FP, test rejouable.* Exemples acceptables : corrélation « échecs puis succès » de la même IP ; règle sur Sysmon 1 (outil de dump connu) ; allowlist précise pour un scanner connu.
