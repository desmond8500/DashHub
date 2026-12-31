# Synchroniser DashHub sur plusieurs appareils

## Démarrer le serveur

Utiliser Node.js 22 ou 24 et un dossier privé accessible en écriture. Depuis la racine du projet, exécuter la commande suivante.

```sh
node server/server.mjs
```

Le processus écoute par défaut sur `127.0.0.1:3000`. Les variables `HOST` et `PORT` permettent de changer cette adresse. Aucun paquet npm n’est requis. Une seule instance doit écrire dans le dossier.

Au premier démarrage, le serveur génère une clé dans `server/.key`. Consulter ce fichier depuis un terminal privé. Toute personne disposant de la clé peut lire et remplacer le catalogue. Le client mémorise la clé dans le profil du navigateur.

## Connecter deux appareils

1. Depuis le premier appareil, exporter une sauvegarde JSON et ouvrir le bouton **Local**.
2. Pour un test sur la même machine, saisir `http://127.0.0.1:3000`. Pour plusieurs appareils, utiliser l’origine HTTPS du serveur, par exemple `https://sync.exemple.com`, sans chemin ni suffixe `/sync`.
3. Saisir la clé et cliquer sur **Connecter et synchroniser**. Sur un serveur vide, la première copie devient le catalogue partagé.
4. Attendre **Synchronisé**, puis connecter le deuxième appareil. Vérifier le transfert en ajoutant un favori.
5. Garder DashHub ouvert pour les échanges périodiques. Le client vérifie les changements toutes les 30 secondes, lors des modifications, au retour du réseau et à la reprise du focus.

## Hébergement sur Alwaysdata

Placer uniquement `server.mjs` dans un dossier privé persistant. Dans **Web → Sites**, créer un site Node.js sur un sous-domaine HTTPS. Définir le dossier privé comme répertoire de travail et utiliser la commande `node server.mjs`. Conserver les variables HOST et PORT fournies par l’hébergeur. Ne jamais exposer ce dossier en site statique. La racine de l’API retourne normalement 404.

## Conflits et dépannage

| État | Action |
| --- | --- |
| Clé refusée | Vérifier la clé du serveur et l’adresse. |
| Serveur inaccessible | Vérifier le processus, le réseau et le certificat HTTPS. Garder une copie locale. |
| Conflit | Exporter le JSON local, cliquer sur l’état puis relancer la synchronisation. Choisir entre charger la copie distante et remplacer la copie distante. Aucune fusion automatique des fiches. |
| Onglet à recharger | Exporter toute saisie à conserver et recharger la page. Utiliser un seul onglet actif par profil. |

## API et sauvegardes

Les requêtes utilisent `Authorization: Bearer <clé>`. GET `/sync` renvoie les champs `rev` et `apps`, tous deux nuls avant la première écriture. POST `/sync` reçoit un objet JSON contenant la révision lue et le tableau complet des fiches. Une révision périmée produit HTTP 409. Un envoi réussi renvoie la nouvelle révision.

Le fichier `data.json` contient la révision et le catalogue. `previous.json` conserve uniquement la version précédente. Sauvegarder régulièrement ces fichiers et la clé hors du dépôt. Pour restaurer, arrêter le processus, mettre de côté le fichier courant, recopier la sauvegarde serveur sous le nom `data.json` puis redémarrer. Les exports JSON de l’interface contiennent uniquement les fiches et se restaurent via le bouton d’import.
