# V0 — Présentation du cours

**Durée cible :** ~2 min 40  
**Statut :** produit (Remotion board) — à relire groupe puis mentor  
**Issue :** #11

## Message

Trop d’alertes, trop peu de signal. Le cours enseigne une méthode Detection Engineering pour un SOC — pas l’installation d’un outil.

## Script VO (terrain)

1. Dans un vrai SOC, tu ouvres la journée avec des centaines d’alertes. La plupart, c’est du bruit. Sans méthode, tu noies le signal dans le volume.
2. Le SOC, ce n’est pas un outil que tu installes. C’est une organisation : des gens, des process, et de la tech.
3. Une alerte, concrètement : une règle a vu un comportement qui mérite un regard. Cycle : événement, règle, alerte, triage, action.
4. Premier bloc : les logs. Windows, pare-feu, identité, EDR. Pas de sources utiles centralisées → rien à détecter.
5. Le SIEM collecte, parse, corrèle. Ce cours enseigne à concevoir la détection qui l’alimente.
6. MITRE ATT&CK catalogue les techniques. Un TTP décrit un comportement. On détecte un comportement, pas juste une IP jetable.
7. Une règle = hypothèse testable sur un TTP. Exemple : 4625 en rafale puis succès → candidat brute force.
8. Méthode en huit étapes : technique, hypothèse, logs, règle, simulation, vérif, faux positifs, SOP.
9. Trois cas Windows : 4625, LSASS, RDP à risque. Même grille.
10. Triage Tier 1 : nothing / consult / escalate + justification.
11. Ensuite : investiguer, répondre, améliorer. Un SOC mature = loop permanent.
12. Tu repartiras avec une méthode, un lab, une SOP. Suite : V1 — le SOC en détail.

## Visuel

Tableau / schémas chaîne alerte, piliers, pipeline, ATT&CK, triage.
