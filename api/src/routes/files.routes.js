const express = require('express')
const router = express.Router()
const filesService = require('../services/file.services')
const externalApi = require('../adapters/external.api')

// GET /files/data — endpoint principal obligatorio
// Opcional: acepta? fileName=<nombre> para filtrar por archivo
router.get('/data', async (req, res) => {
  try {
    const { fileName } = req.query
    const data = await filesService.getFilesData(fileName || null)
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error', message: error.message })
  }
})

// GET /files/list — endpoint opcional
router.get('/list', async (req, res) => {
  try {
    const files = await externalApi.getFileList()
    res.json({ files })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error', message: error.message })
  }
})

module.exports = router
