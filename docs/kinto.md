# Synchronisation Kinto · DashHub 0.5

## Première connexion

1. Dans la version précédente, ouvrir le bouton d’état et exporter une sauvegarde JSON. Conserver le fichier hors du dépôt.
2. Installer la nouvelle extension ou ouvrir la page web. Si le catalogue local est vide de personnalisations, importer la sauvegarde avant la première connexion.
3. Cliquer sur **Local**, choisir **Kinto**, vérifier l’adresse HTTPS préremplie et saisir les identifiants du compte Kinto. Utiliser un compte personnel préalablement créé sur le serveur.
4. Cliquer sur **Connecter et synchroniser**. Attendre **Synchronisé** avant de connecter un autre appareil au même compte.
5. Sur le deuxième appareil, vérifier le transfert en ajoutant une tâche. Laisser les deux pages ouvertes pendant un cycle de 30 secondes. Fermer les listes de tâches après saisie pour permettre leur actualisation.

L’extension et la page web possèdent chacune leur propre copie locale. Le profil du navigateur conserve les identifiants et les données en clair. Utiliser un profil personnel. **Déconnecter cet appareil** retire les identifiants enregistrés et conserve le catalogue. Les exports JSON contiennent les fiches et leurs tâches sans les identifiants de connexion.

## Fonctionnement

Le client utilise l’API REST Kinto v1 et l’authentification Basic du module accounts. Il attend le module default_bucket et les droits de création dans le bucket personnel. À la première connexion, il crée si nécessaire la collection dashhub et l’enregistrement catalog. Vérifier que le serveur ne donne aucun accès public à cette collection. Le serveur Node.js reste disponible comme option séparée.

Le catalogue complet est stocké dans le champ apps de cet enregistrement. Chaque écriture est conditionnée à la révision lue. Les changements hors ligne sont conservés dans localStorage et repris à la reconnexion ou à la réouverture. La dernière copie commune permet de fusionner les changements sur des fiches ou tâches différentes.

En cas de modifications incompatibles sur la même tâche, exporter la copie locale avant de cliquer sur **Conflit** puis **Connecter et synchroniser**. Le choix manuel porte sur le catalogue entier. Un refus HTTP 412 signale une modification pendant l’écriture. Relancer la synchronisation pour récupérer la révision récente.

## Diagnostic

- **Identifiants refusés** — vérifier le compte et le mot de passe Kinto.
- **Accès refusé** — vérifier les permissions du bucket, de la collection et de l’enregistrement.
- **Serveur inaccessible** — contrôler HTTPS, le chemin /v1 et les requêtes CORS du navigateur.
- **Catalogue distant supprimé** — sauvegarder la copie locale et contrôler la suppression avant de reconnecter le compte.

L’administrateur doit prévoir un stockage persistant et des sauvegardes du serveur. Le stockage mémoire de Kinto convient uniquement aux tests.
