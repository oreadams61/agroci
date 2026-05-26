const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connecté !'))
  .catch((err) => console.log('❌ Erreur MongoDB :', err))

const authRoutes = require('./routes/auth')
const marketplaceRoutes = require('./routes/marketplace')
const diagnosticRoutes = require('./routes/diagnostic')

app.use('/api/auth', authRoutes)
app.use('/api/marketplace', marketplaceRoutes)
app.use('/api/diagnostic', diagnosticRoutes)

app.get('/', (req, res) => {
  res.json({ message: '🌱 AgroCI API fonctionne !' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Serveur AgroCI lancé sur le port ${PORT}`)
})