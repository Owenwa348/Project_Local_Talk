import dotenv from 'dotenv'
dotenv.config() // ⭐ ต้องบรรทัดแรก

import express from 'express'
import cors from 'cors'
import translateRoute from './routes/translate.route.js'

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}))

app.use(express.json())

app.use('/api/translate', translateRoute)

const PORT = 3001
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`)
  console.log('✅ API KEY loaded:', !!process.env.GOOGLE_API_KEY)
})