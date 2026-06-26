# Guide de déploiement Vercel - Résidence Martha

Ce guide explique comment mettre le site Résidence Martha en ligne gratuitement sur Vercel pour permettre au client de tester toutes les fonctionnalités de démonstration.

## 1. Ce qu'il faut envoyer sur GitHub

Il faut envoyer tout le dossier du projet :

```txt
D:\martha-residence-platform
```

Ne pas envoyer uniquement le dossier `frontend`, car l'API Vercel de démonstration se trouve dans le dossier `api`.

La racine du projet doit contenir au minimum :

```txt
api/
backend/
frontend/
img/
MarthaSquare/
package.json
vercel.json
README.md
```

## 2. Créer le repository GitHub

1. Ouvrir https://github.com
2. Cliquer sur `New repository`
3. Nom recommandé :

```txt
martha-residence-platform
```

4. Choisir `Public` ou `Private`
5. Cliquer sur `Create repository`
6. Uploader tous les fichiers du dossier :

```txt
D:\martha-residence-platform
```

## 3. Importer le projet dans Vercel

1. Ouvrir ton dashboard Vercel :

```txt
https://vercel.com/tonyetony11-8224s-projects
```

2. Cliquer sur `Add New...`
3. Cliquer sur `Project`
4. Connecter GitHub si Vercel le demande
5. Sélectionner le repository :

```txt
martha-residence-platform
```

6. Cliquer sur `Import`

## 4. Configuration Vercel

Dans l'écran de configuration du projet, mettre exactement :

```txt
Framework Preset : Other
Root Directory : ./
Build Command : npm run build
Output Directory : frontend/dist
Install Command : npm install
```

Ne pas mettre `frontend` comme Root Directory.

La racine doit rester `./`, sinon l'API dans le dossier `api` ne sera pas déployée.

## 5. Variables d'environnement

Pour la démonstration, aucune variable d'environnement n'est obligatoire.

L'application utilise automatiquement :

```txt
/api
```

pour communiquer avec l'API Vercel.

## 6. Lancer le déploiement

1. Cliquer sur `Deploy`
2. Attendre la fin du build
3. Vercel donnera une URL du type :

```txt
https://martha-residence-platform.vercel.app
```

C'est cette URL qu'il faut envoyer au client.

## 7. Tester le site après déploiement

Tester les pages suivantes :

```txt
https://ton-url-vercel.vercel.app
https://ton-url-vercel.vercel.app/#/appartements
https://ton-url-vercel.vercel.app/#/disponibilites
https://ton-url-vercel.vercel.app/#/reservation
https://ton-url-vercel.vercel.app/#/contact
```

Tester aussi l'API :

```txt
https://ton-url-vercel.vercel.app/api/accommodations
```

Si cette page affiche du texte JSON avec les appartements, l'API fonctionne.

## 8. Fonctionnalités disponibles en démonstration

Le client pourra tester :

- navigation complète du site ;
- pages appartements ;
- disponibilités ;
- formulaire de réservation ;
- calcul automatique des nuitées ;
- calcul automatique du total ;
- options navette et blanchisserie ;
- choix du mode de paiement ;
- formulaires MTN MoMo, Orange Money, Visa et paiement sur place ;
- API paiement sandbox ;
- choix d'envoi du ticket par email, WhatsApp ou les deux ;
- génération du ticket de réservation stylisé ;
- aperçu du ticket.

## 9. Limite importante de la version gratuite

Sur Vercel gratuit, les réservations sont stockées en mémoire pour la démonstration.

Cela signifie :

- le client peut tester le parcours normalement ;
- les données peuvent disparaître après redémarrage automatique de Vercel ;
- ce n'est pas encore une base de données de production.

Pour une vraie production, il faudra brancher une base de données permanente comme :

```txt
Neon PostgreSQL
Vercel Postgres
Supabase
```

## 10. En cas d'erreur de build

Vérifier que ces fichiers existent à la racine :

```txt
package.json
vercel.json
api/[...path].js
frontend/package.json
frontend/src/main.jsx
```

Vérifier aussi que la configuration Vercel est bien :

```txt
Build Command : npm run build
Output Directory : frontend/dist
Root Directory : ./
```

## 11. Résumé rapide

1. Envoyer tout `D:\martha-residence-platform` sur GitHub.
2. Aller dans Vercel.
3. `Add New...` puis `Project`.
4. Importer le repository GitHub.
5. Garder `Root Directory : ./`.
6. Mettre `Build Command : npm run build`.
7. Mettre `Output Directory : frontend/dist`.
8. Cliquer sur `Deploy`.
9. Envoyer l'URL Vercel au client.
