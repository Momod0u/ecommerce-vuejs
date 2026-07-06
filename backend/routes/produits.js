const express = require('express');
const router = express.Router();
const db = require('../db');

// Route qui récupère tous les produits
router.get('/', async (req, res) => {
    try {
        let [produits] = await db.query("SELECT * FROM produit");
        res.json(produits);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

// Route qui ajoute un produit
router.post('/', async (req, res) => {
    try {
        let { nom, stock, image, prix } = req.body;
        let [result] = await db.query(
            "INSERT INTO produit (nom, stock, image, prix) VALUES (?, ?, ?, ?)",
            [nom, stock, image, prix]
        );
        res.status(201).json({ msg: "Produit ajouté", id: result.insertId });
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

// Route qui modifie un produit
router.put('/:id', async (req, res) => {
    try {
        let { nom, stock, image, prix } = req.body;
        let [result] = await db.query(
            "UPDATE produit SET nom = ?, stock = ?, image = ?, prix = ? WHERE id = ?",
            [nom, stock, image, prix, req.params.id]
        );
        res.json({ msg: "Produit modifié" });
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

// Route qui supprime un produit
router.delete('/:id', async (req, res) => {
    try {
        let [result] = await db.query(
            "DELETE FROM produit WHERE id = ?",
            [req.params.id]
        );
        res.json({ msg: "Produit supprimé" });
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

// Route qui gère une commande
router.post('/commande', async (req, res) => {
    try {
        let panier = req.body;

        for (let article of panier) {
            let [rows] = await db.query(
                "SELECT stock FROM produit WHERE id = ?",
                [article.id]
            );
            if (rows[0].stock < article.quantite) {
                return res.status(400).json({
                    msg: `Stock insuffisant pour le produit : ${article.nom}`
                });
            }
        }

        for (let article of panier) {
            await db.query(
                "UPDATE produit SET stock = stock - ? WHERE id = ?",
                [article.quantite, article.id]
            );
        }

        let numeroCommande = Math.floor(Math.random() * 1000000);
        res.status(201).json({ numeroCommande });

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

module.exports = router;