const express = require('express')
const app = express()

// COSRS basico
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
  next()
})

// Rutas
const filesRoutes = require('./routes/files.routes')
app.use('/files', filesRoutes)

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }))

module.exports = app
