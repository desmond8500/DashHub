# DashHub

DashHub regroupe les applications dans un catalogue Vue 3. Chaque fiche donne accès au dépôt GitHub, à ses releases et au site déployé. La recherche, les favoris et les modifications fonctionnent hors connexion.

## Démarrage rapide

Télécharger [le code de main](https://github.com/desmond8500/DashHub/archive/refs/heads/main.zip) et décompresser l’archive. Les deux modes utilisent les mêmes fichiers et ne nécessitent aucune compilation.

| Mode | Démarrage |
| --- | --- |
| Page web locale | Ouvrir [firefox/index.html](firefox/index.html) depuis le dossier extrait. Garder les autres fichiers à côté. |
| Extension Firefox 140+ sur ordinateur | Ouvrir `about:debugging#/runtime/this-firefox`, cliquer sur **Charger un module complémentaire temporaire**, puis sélectionner [firefox/manifest.json](firefox/manifest.json). |

Dans Firefox, ouvrir le menu des extensions, puis le menu de DashHub et choisir **Épingler à la barre d’outils**. Cliquer sur l’icône violette ou utiliser **Alt + Maj + H** pour ouvrir un onglet. La page de nouvel onglet habituelle reste inchangée.

L’installation temporaire prend fin au redémarrage de Firefox. Exporter les données avant de retirer ou recharger l’extension. Une installation permanente dans Firefox standard demande une version signée par Mozilla.

## Utiliser le catalogue

1. Cliquer sur **Ajouter**, saisir un nom et choisir une catégorie. Les liens sont facultatifs.
2. Renseigner l’URL du dépôt GitHub. Si le champ Releases est vide, DashHub ajoute automatiquement `/releases` au lien du dépôt. Ce raccourci ne vérifie pas la disponibilité d’une version.
3. Utiliser l’étoile pour les favoris et le crayon pour modifier ou retirer une fiche. Retirer une fiche laisse le dépôt GitHub intact.
4. Rechercher par nom, description, catégorie ou dépôt. Basculer entre grille et liste depuis la barre de tri.

## Sauvegarde et migration

Le catalogue est enregistré dans le stockage local du navigateur. La page web et l’extension ont chacune leur propre copie. Le catalogue public initial exclut les dépôts privés. Les fiches ajoutées localement ne modifient pas ce dépôt GitHub.

Pour migrer depuis DashHub 0.2, ouvrir le bouton d’état en haut de l’ancienne page et exporter la copie JSON. Dans la nouvelle interface, cliquer sur **Local → Importer un catalogue JSON**. L’import remplace le catalogue entier. Sauvegarder d’abord la copie de destination et vérifier le résultat avant de connecter un serveur.

## Synchronisation facultative
 
Pour le service par défaut, suivre le [guide Kinto](docs/kinto.md). Un compte Kinto est nécessaire pour synchroniser les applications et les tâches. Le mode local reste disponible sans compte.

Pour le mode alternatif, le [guide du serveur Node.js](docs/synchronisation.md) explique le démarrage, la connexion de plusieurs appareils, les conflits et la restauration. Le serveur est indépendant de l’interface. Aucun compte GitHub ni serveur n’est requis pour le mode local.

## Organisation du code

- `firefox/app.js` contient le rendu Vue précompilé, le catalogue initial et la logique de synchronisation.
- `firefox/style.css` définit les vues bureau et mobile.
- `firefox/background.js` et `manifest.json` pilotent l’ouverture dans Firefox.
- `firefox/vue.js` et `icons.js` sont les bibliothèques embarquées. Leurs licences figurent dans le même dossier.
- `server/server.mjs` fournit l’API Node.js.

Pour tester une modification, recharger la page ou l’extension, ajouter une fiche, la marquer comme favorite puis vérifier sa présence après rechargement. Pour créer une archive de test, compresser le contenu de `firefox/` avec `manifest.json` à la racine du ZIP.

## Suivre les tâches par application · v0.4

Cliquer sur **Tâches** dans une fiche pour ajouter, renommer, cocher ou supprimer une tâche. Décocher une tâche la remet à faire. La fiche affiche le nombre de tâches terminées sur le total. La recherche du catalogue inclut le texte des tâches.

Les anciens catalogues démarrent avec des listes vides. Chaque modification est enregistrée avec la fiche et suit la même synchronisation facultative. Les exports JSON incluent les tâches. Supprimer une fiche retire aussi sa liste.
