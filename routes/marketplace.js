const express = require('express');
const router = express.Router();
const Produit = require('../models/Produit');

// OBTENIR TOUS LES PRODUITS
router.get('/', async (req, res) => {
  try {
    const produits = await Produit.find().populate('vendeur', 'nom localisation');
    res.json(produits);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// AJOUTER UN PRODUIT
router.post('/', async (req, res) => {
  try {
    const produit = new Produit(req.body);
    await produit.save();
    res.status(201).json(produit);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
});

module.exports = router;