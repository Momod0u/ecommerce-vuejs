# ecommerce-vuejs

Petite boutique en ligne : on affiche des produits, on les ajoute au panier, on valide la commande et le stock se met à jour. Une page d'administration permet d'ajouter, modifier et supprimer des produits.

Réalisé avec Vue 3 pour le frontend, Express pour l'API et MySQL pour la base de données.

## Installation

Il faut avoir Node.js et MySQL installés.

```bash
git clone https://github.com/Momod0u/ecommerce-vuejs.git
cd ecommerce-vuejs/backend
npm install
cd ../frontend
npm install
```

Dans MySQL, créer une base avec une table `produit` (colonnes `id`, `nom`, `stock`, `image`, `prix`).

Créer un fichier `.env` dans le dossier `backend` :

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ton_mot_de_passe
DB_NAME=nom_de_ta_base
```

## Lancer le projet

Dans deux terminaux :

```bash
cd backend
node server.js
```

```bash
cd frontend
npm run dev
```

L'API tourne sur http://localhost:3000 et le site sur http://localhost:5173.

## Limites

Projet d'apprentissage : pas de connexion utilisateur, la page d'administration n'est pas protégée et le panier est perdu quand on recharge la page.
