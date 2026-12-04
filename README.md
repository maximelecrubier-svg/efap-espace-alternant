# EFAP · Espace Alternant

Application de bureau (Windows, macOS, Linux) qui regroupe toute ta vie d'alternant EFAP :
planning école / entreprise, cours, devoirs et notes, prise de notes, mails et agenda Outlook,
missions en entreprise, actualités et liens rapides.

Tout reste **sur ton ordinateur** :
- tes données → fichier `donnees.json` dans le dossier de l'application ;
- tes cours → de vrais fichiers dans `Documents/EFAP Espace Alternant/Cours/<matière>/`
  (tu peux aussi y déposer des fichiers depuis l'explorateur, ils apparaissent dans l'app).

---

## Pour les étudiants

1. Ouvrir le lien de téléchargement
2. Installer
3. Cliquer sur « Se connecter avec mon compte EFAP »

C'est tout. Ensuite, l'app se met à jour toute seule.

## Pour le développeur

Tout est expliqué dans **[GUIDE-DEVELOPPEUR.md](GUIDE-DEVELOPPEUR.md)** : connexion Microsoft,
accord de l'EFAP, publication automatique sur GitHub et page de téléchargement.

Lancer en local : `npm install` puis `npm start`.

## Fonctionnalités

| Module | Ce qu'il fait |
|---|---|
| Accueil | Cours du jour, échéances, mails, moyenne, agenda Outlook, actus, entreprise |
| Planning | Semaine type + calendrier d'alternance (rythme réglable) |
| Mes cours | Un dossier par matière, glisser-déposer, ouverture dans l'appli par défaut |
| Devoirs & notes | Échéances avec compte à rebours, notes avec coefficients, moyennes |
| Mails | Boîte Outlook, « Répondre dans Outlook », mail → devoir ou note |
| Prise de notes | Éditeur par matière, enregistrement automatique, export `.md` |
| Espace entreprise | Contrat, tuteur, mémoire, absences, missions (tableau à glisser) |
| Rappels | Notifications système à J-3, J-1 et le jour J |
| Système | Barre des tâches, lancement au démarrage, recherche globale `Ctrl + K` |

## Structure du projet

```
main.js        processus principal : fenêtre, barre des tâches, fichiers, Microsoft 365
preload.js     pont sécurisé entre l'interface et le système
renderer/      interface (index.html, app.js, logo)
build/icon.png icône de l'application
docs/          page de téléchargement (GitHub Pages)
.github/       construction automatique des installateurs
```

## Idées pour la suite
- Import de l'emploi du temps EFAP (fichier `.ics`)
- Fichiers de cours synchronisés avec OneDrive / Teams (`Files.Read`)
- Assistant IA (Work IQ) : « résume mes mails », « que dois-je rendre cette semaine ? »
- Flux RSS pour les actualités de l'école et du secteur

*Projet étudiant personnel, non officiel. Le nom et le logo EFAP appartiennent à l'école :
demande son accord avant de diffuser l'application à d'autres étudiants.*
