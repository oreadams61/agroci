const jwt = require('jsonwebtoken');

const verifierToken = (req, res, next) => {
  const token = req.header('Authorization');

  if (!token) {
    return res.status(401).json({ message: 'Accès refusé, token manquant' });
  }

  try {
    const tokenPur = token.replace('Bearer ', '');
    const verifie = jwt.verify(tokenPur, process.env.JWT_SECRET);
    req.utilisateur = verifie;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

module.exports = verifierToken;