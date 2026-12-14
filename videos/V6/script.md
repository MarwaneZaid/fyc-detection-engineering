# V6 — Sysmon

- **Auteur / tournage** : à attribuer
- **Durée cible** : 2–3 min
- **Relu par** : à faire
- **Issue** : #6
- **Poly lié** : Chap.3 Logs Windows et Sysmon
- **Message clé** : Sysmon complète Windows (process, réseau, accès à LSASS), mais seulement si sa configuration le demande.
- **Statut** : script étoffé lors de la revue du 2026-12-15 (la version précédente tenait en 2 phrases). À relire. Le MP4 déjà généré vient de l'ancien texte : à régénérer.

> Texte à dire en voix off. Rythme : environ 130 mots par minute. Sigles et numéros écrits pour la voix de synthèse : voir `videos/LEXIQUE_TTS.md`.

## 0:00 → 0:40 — Ce que le journal Security ne voit pas

**À l'écran** : Deux colonnes : « Security » (connexions) / « Sysmon » (process, réseau, accès).

**Texte à dire** :

Le journal Security dit qui s’est connecté. Il dit très peu sur ce que fait ensuite un programme : quels fichiers, quelles connexions réseau, quels autres processus il touche. Pour ça, on ajoute Sysmon.

## 0:40 → 1:40 — Sysmon, trois événements pour le cours

**À l'écran** : Tableau : Event ID 1, 3, 10, avec un exemple chacun.

**Texte à dire** :

Sysmon, System Monitor, est un outil gratuit de Microsoft, de la suite Sysinternals. Il s’installe comme un service et écrit ses propres journaux. Chaque type d’événement a son numéro, et il ne faut pas les confondre avec ceux de Windows.

Sysmon un : création de processus. Avec la ligne de commande complète.

Sysmon trois : connexion réseau initiée par un processus. Utile pour repérer le C deux.

Sysmon dix : accès d’un processus à un autre processus. C’est celui qui voit quelqu’un lire la mémoire de LSASS, notre cas deux.

## 1:40 → 2:30 — La configuration décide de tout

**À l'écran** : Extrait de fichier XML avec la section ProcessAccess sur lsass.exe, surlignée.

**Texte à dire** :

Sysmon n’écrit que ce que son fichier de configuration lui demande. Trop large : tu noies le SIEM sous le bruit. Trop étroit : tu as des trous de détection. Pour notre règle LSASS, la configuration doit demander explicitement l’événement dix sur lsass point exe. Sinon, la règle ne verra jamais rien, même parfaitement écrite.

Il existe des configurations communautaires très utilisées, comme celle de SwiftOnSecurity. Pour le lab, on part d’une configuration minimale : création de processus, connexion réseau, accès à LSASS.

## 2:30 → 3:00 — Takeaway

**À l'écran** : Phrase clé + CTA V7.

**Texte à dire** :

Retiens : Security voit les connexions, Sysmon voit les comportements des programmes. Et la configuration décide de ta couverture, et de ton bruit. Dans la prochaine vidéo : la méthode pour transformer tout ça en détection.

**Commandes à montrer** (VM Windows de lab) :

```powershell
# Installation avec une configuration (adapter le nom du fichier)
sysmon64.exe -accepteula -i sysmonconfig.xml
```

```xml
<!-- Extrait minimal : journaliser les accès à lsass.exe (Event ID 10). Adapter schemaversion à la version de Sysmon installée (sysmon64 -s). -->
<Sysmon schemaversion="4.90">
  <EventFiltering>
    <RuleGroup name="lsass" groupRelation="or">
      <ProcessAccess onmatch="include">
        <TargetImage condition="end with">\lsass.exe</TargetImage>
      </ProcessAccess>
    </RuleGroup>
  </EventFiltering>
</Sysmon>
```

Les événements Sysmon sont dans le journal `Microsoft-Windows-Sysmon/Operational` ; l'agent Wazuh doit être configuré pour le lire.

---

## Checklist avant envoi au relecteur

- [ ] Config Sysmon testée sur la VM de lab (un événement 10 apparaît quand un processus ouvre lsass.exe)
- [ ] Version de schemaversion adaptée à la version installée
- [ ] Script relu à voix haute avec un chrono
- [ ] Schémas et captures prêts, sans spoiler des exercices
- [ ] VO / TTS testée
- [ ] Sous-titres
- [ ] Relecture par un autre membre
- [ ] Fichiers dans `videos/V6/`

_Mots dans le script : ~243 (≈ 1.9 min à 130 mots/min)._
