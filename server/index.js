import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json({ limit: '1mb' }))

const dataDir = path.join(__dirname, '..', 'server-data')
const dataFile = path.join(dataDir, 'annotations.json')
const defaultFile = path.join(__dirname, '..', 'src', 'data', 'floorplanAnnotations.json')

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
}

function readJsonSafe(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

app.get('/api/annotations', (req, res) => {
  ensureDataDir()
  const current = readJsonSafe(dataFile)
  if (current) return res.json(current)
  const fallback = readJsonSafe(defaultFile) || []
  return res.json(fallback)
})

app.post('/api/annotations', (req, res) => {
  ensureDataDir()
  const body = req.body
  if (!Array.isArray(body)) {
    return res.status(400).json({ ok: false, error: 'Expected an array of annotations' })
  }
  try {
    fs.writeFileSync(dataFile, JSON.stringify(body, null, 2), 'utf-8')
    return res.json({ ok: true })
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Failed to write annotations' })
  }
})

app.post('/api/annotations/reset', (req, res) => {
  ensureDataDir()
  const fallback = readJsonSafe(defaultFile) || []
  try {
    fs.writeFileSync(dataFile, JSON.stringify(fallback, null, 2), 'utf-8')
    return res.json({ ok: true })
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Failed to reset annotations' })
  }
})

app.post('/api/annotations/clear', (req, res) => {
  ensureDataDir()
  try {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 2), 'utf-8')
    return res.json({ ok: true })
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Failed to clear annotations' })
  }
})

app.listen(PORT, () => {
  console.log(`Annotation API running on http://localhost:${PORT}`)
})