# Guide développeur : mettre l'app en ligne pour les étudiants

Ce guide, c'est pour toi seulement, et tu ne le fais **qu'une fois**.
Ensuite, pour un étudiant, il n'y a que trois gestes :

> **Lien → Installer → « Se connecter avec mon compte EFAP »**

Durée totale : environ 30 minutes.

---

## Étape 1 · Activer la connexion Microsoft (10 min)

Une seule inscription sert à tous les étudiants.

1. Va sur **https://entra.microsoft.com** avec ton compte EFAP (ou un compte Microsoft 365 développeur).
2. *Identité → Applications → Inscriptions d'applications → **Nouvelle inscription***
   - Nom : `EFAP Espace Alternant`
   - Types de comptes : **Comptes dans un annuaire organisationnel (multilocataire)**
   - URI de redirection : **Client public/natif (mobile et bureau)** → `http://localhost`
3. *Autorisations des API → Ajouter → Microsoft Graph → Autorisations déléguées* :
   `User.Read`, `Mail.Read`, `Calendars.Read`
   Pour l'**assistant IA (Work IQ)** : *Ajouter une autorisation → API utilisées par mon organisation*,
   cherche **Work IQ** → *Autorisations déléguées* → **WorkIQAgent.Ask**.
4. *Vue d'ensemble* : copie l'**ID d'application (client)**.
5. Dans `main.js`, remplace la valeur de `CLIENT_ID` :
   ```js
   const CLIENT_ID = process.env.EFAP_CLIENT_ID || 'colle-ton-id-ici';
   ```

> Si tu n'as pas le droit de créer une inscription avec ton compte EFAP, crée un compte gratuit
> sur https://developer.microsoft.com/microsoft-365/dev-program ou https://azure.microsoft.com/free.
> L'app restera « multilocataire » et fonctionnera quand même avec les comptes EFAP.

## Étape 2 · Faire valider l'app par l'EFAP (le point clé)

Selon les réglages de l'école, chaque étudiant pourra peut-être accepter lui-même les
autorisations à sa première connexion. Mais beaucoup d'écoles bloquent ça : l'étudiant voit alors
« **Approbation de l'administrateur requise** ».

La solution : un administrateur informatique de l'EFAP donne son **accord une seule fois pour toute
l'école**. Envoie-lui ce lien, en remplaçant `TON_ID` :

```
https://login.microsoftonline.com/organizations/adminconsent?client_id=TON_ID
```

Arguments à mettre en avant : lecture seule, aucune donnée stockée sur un serveur (tout reste sur
le PC de l'étudiant), code consultable sur GitHub, et seulement 3 autorisations standard.

## Étape 3 · Publier les installateurs sur GitHub (10 min)

1. Crée un compte sur https://github.com, puis un dépôt public nommé `efap-espace-alternant`.
2. Dans `package.json` (section `build.publish`) et dans `docs/index.html` (constante `OWNER`),
   remplace `maximelecrubier-svg` par ton pseudo.
3. Envoie le projet :
   ```bash
   git init && git add . && git commit -m "Version 1.0.0"
   git branch -M main
   git remote add origin https://github.com/maximelecrubier-svg/efap-espace-alternant.git
   git push -u origin main
   git tag v1.0.0 && git push --tags
   ```
4. GitHub construit automatiquement l'installateur Windows (.exe) et Mac (.dmg) en une dizaine de
   minutes (onglet *Actions*). Les fichiers apparaissent ensuite dans *Releases*.

## Étape 4 · Le lien à donner aux étudiants (2 min)

Sur GitHub : *Settings → Pages → Source : Deploy from a branch → `main` / dossier `/docs`*.

Ta page de téléchargement est en ligne :

```
https://maximelecrubier-svg.github.io/efap-espace-alternant/
```

**C'est ce lien que tu partages.** La page détecte Windows ou Mac et propose le bon fichier.

---

## Publier une mise à jour

1. Modifie le code (ou demande à Claude de le faire).
2. Augmente `"version"` dans `package.json` (par exemple `1.0.1` puis `1.0.2`).
3. `git commit -am "1.0.2" && git push`

GitHub reconstruit et publie les installateurs tout seul, en 3 à 5 minutes. Ensuite :
- **Windows** : l'app télécharge la mise à jour en arrière-plan et l'installe au prochain lancement
  (un bandeau propose aussi « Redémarrer et mettre à jour »).
- **Mac** : un bandeau « Nouvelle version disponible » apparaît, avec un bouton de téléchargement.
  La mise à jour 100 % automatique sur Mac demande une app signée (compte Apple Developer, 99 $ par an).

## Assistant IA (Work IQ)

L'onglet « Assistant IA » interroge Microsoft Work IQ : l'étudiant pose une question
(« Qu'est-ce que je dois rendre cette semaine ? ») et obtient une réponse construite à partir de
ses mails, de son agenda, de ses fichiers et de Teams. Pour que ça marche, il faut **côté école** :
- un administrateur qui active Work IQ dans le tenant de l'école et donne son consentement à
  la permission `WorkIQAgent.Ask` pour ton application ;
- une licence Microsoft 365 Copilot pour les étudiants, **ou** la facturation à l'usage
  (crédits Copilot) activée par l'école. Work IQ est payant : c'est l'école qui paie.

Sans ça, l'assistant affiche un message clair (« Work IQ n'est pas activé pour ton compte ») et
le reste de l'app fonctionne normalement. C'est un bon argument « premium » à vendre aux écoles.

## Emploi du temps (Pronote Campus)

Chaque étudiant colle **une fois** son lien iCal personnel (Pronote Campus → Emploi du temps →
icône iCal → Copier l'adresse), à l'écran de bienvenue ou dans les Réglages. L'app relit ce lien
toutes les 30 minutes : les cours ajoutés, déplacés ou annulés apparaissent tout seuls.
Si l'option iCal n'apparaît pas dans Pronote Campus, c'est l'EFAP qui doit l'autoriser
(profil d'autorisation étudiant → « Récupérer l'emploi du temps au format iCal »).

## Bon à savoir

- **Message de sécurité à l'installation** : sans certificat de signature, Windows affiche
  « Windows a protégé votre ordinateur » et le Mac bloque la première ouverture. La page de
  téléchargement explique quoi faire. Pour le supprimer : certificat de signature de code Windows
  (environ 100 à 300 € par an) et compte Apple Developer (99 $ par an). Si l'EFAP adopte le
  projet, l'école peut les prendre en charge.
- **Tester en local** : `npm install` puis `npm start`.
- **Où sont les données d'un étudiant** : `donnees.json` dans le dossier de l'application, et les
  cours dans `Documents/EFAP Espace Alternant/Cours/`.
