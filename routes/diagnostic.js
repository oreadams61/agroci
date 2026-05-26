const express = require('express')
const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { typeCulture } = req.body

    const diagnostics = {
      'cacao': {
        maladie: 'Pourriture brune du cacao',
        gravite: 'Modérée',
        description: 'Taches brunes sur les cabosses, pourriture visible.',
        traitement: 'Appliquer un fongicide à base de cuivre. Enlever les cabosses infectées.',
        prevention: 'Tailler régulièrement. Éviter l\'excès d\'humidité.',
        conseil: 'En Côte d\'Ivoire, traiter avant la saison des pluies (avril-juin).'
      },
      'tomate': {
        maladie: 'Mildiou de la tomate',
        gravite: 'Grave',
        description: 'Taches noires sur feuilles, flétrissement rapide.',
        traitement: 'Fongicide Mancozèbe. Arroser le matin uniquement.',
        prevention: 'Espacer les plants. Rotation des cultures.',
        conseil: 'À Abidjan, planter en saison sèche pour éviter le mildiou.'
      },
      'maïs': {
        maladie: 'Striure du maïs',
        gravite: 'Modérée',
        description: 'Feuilles striées de jaune, croissance ralentie.',
        traitement: 'Insecticide contre les cicadelles. Arracher les plants infectés.',
        prevention: 'Utiliser des semences certifiées. Traitement semences.',
        conseil: 'Planter en début de saison des pluies en CI pour meilleur rendement.'
      },
      'manioc': {
        maladie: 'Mosaïque du manioc',
        gravite: 'Grave',
        description: 'Feuilles mosaïquées jaune-vert, déformation des feuilles.',
        traitement: 'Pas de traitement chimique. Arracher et brûler les plants.',
        prevention: 'Utiliser des boutures saines certifiées.',
        conseil: 'Choisir des variétés résistantes comme TMS 30572 disponibles en CI.'
      },
      'plantain': {
        maladie: 'Cercosporiose noire',
        gravite: 'Modérée',
        description: 'Taches noires allongées sur feuilles, jaunissement.',
        traitement: 'Fongicide systémique. Enlever feuilles infectées.',
        prevention: 'Bonne aération entre plants. Drainage du sol.',
        conseil: 'Très fréquent dans le sud de la CI. Traiter toutes les 3 semaines.'
      },
      'café': {
        maladie: 'Rouille du caféier',
        gravite: 'Grave',
        description: 'Pustules orangées sous les feuilles, défoliation.',
        traitement: 'Fongicide à base de cuivre ou triazole.',
        prevention: 'Taille pour aérer. Fertilisation équilibrée.',
        conseil: 'Surveiller après les pluies dans les régions de Man et Daloa.'
      },
      'anacarde': {
        maladie: 'Anthracnose de l\'anacarde',
        gravite: 'Modérée',
        description: 'Taches noires sur feuilles et fruits, dessèchement.',
        traitement: 'Fongicide Mancozèbe ou Carbendazime.',
        prevention: 'Tailler après récolte. Ramasser les débris végétaux.',
        conseil: 'Traiter avant floraison dans les régions de Korhogo et Bondoukou.'
      },
      'igname': {
        maladie: 'Anthracnose de l\'igname',
        gravite: 'Faible',
        description: 'Taches brunes sur feuilles, légère défoliation.',
        traitement: 'Fongicide cuivrique. Rotation des cultures.',
        prevention: 'Utiliser des semenceaux sains. Éviter excès d\'azote.',
        conseil: 'Planter en buttes pour améliorer le drainage en zone humide CI.'
      },
      'riz': {
        maladie: 'Pyriculariose du riz',
        gravite: 'Grave',
        description: 'Taches losangiques sur feuilles, attaque des panicules.',
        traitement: 'Fongicide Tricyclazole. Réduire l\'azote.',
        prevention: 'Variétés résistantes. Éviter densité excessive.',
        conseil: 'Fréquent dans les rizières de la vallée du Bandama en CI.'
      }
    }

    const culture = typeCulture?.toLowerCase() || 'cacao'
    const resultat = diagnostics[culture] || {
      maladie: 'Stress hydrique',
      gravite: 'Faible',
      description: 'La plante montre des signes de manque d\'eau ou de nutriments.',
      traitement: 'Arroser régulièrement. Apporter engrais NPK.',
      prevention: 'Maintenir sol humide. Mulching recommandé.',
      conseil: 'En saison sèche en Côte d\'Ivoire, arroser tôt le matin.'
    }

    res.json(resultat)

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router