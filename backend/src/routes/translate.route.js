import express from 'express'
import { translateText } from '../services/llm.service.js'

const router = express.Router()

router.post('/', async (req, res) => {
  const { text, mode } = req.body

  if (!text) {
    return res.status(400).json({ error: 'text is required' })
  }

  try {
    const result = await translateText(text, mode)
    res.json({ result })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

export default router