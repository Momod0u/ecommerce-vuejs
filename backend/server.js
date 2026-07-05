const express = require('express');
const cors = require('cors');

const app = express();
const produitRoute = require('./routes/produits');

// Middleware
app.use(cors());
app.use(express.json());
// Appel Route produit
app.use('/api/produits',produitRoute);

// Lancer le serveur
app.listen(3000,() => {
    console.log("Serveur ecommerce lancé sur le port 3000");
})