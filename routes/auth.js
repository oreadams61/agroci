const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// INSCRIPTION
router.post('/inscription', async (req, res) => {
  try {
    const { nom, email, motDePasse, role, localisation } = req.body;

    const existeDeja = await User.findOne({ email });
    if (existeDeja) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }

    const sel = await bcrypt.genSalt(10);
    const motDePasseChiffre = await bcrypt.hash(motDePasse, sel);

    const utilisateur = new User({
      nom, email,
      motDePasse: motDePasseChiffre,
      role, localisation
    });

    await utilisateur.save();

    const token = jwt.sign(
      { id: utilisateur._id, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      utilisateur: { id: utilisateur._id, nom, email, role }
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
});

// CONNEXION
router.post('/connexion', async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    const utilisateur = await User.findOne({ email });
    if (!utilisateur) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    const estValide = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
    if (!estValide) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    const token = jwt.sign(
      { id: utilisateur._id, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      utilisateur: { id: utilisateur._id, nom: utilisateur.nom, email, role: utilisateur.role }
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
});

module.exports = router;