import dotenv from 'dotenv'
dotenv.config()

import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY
})

const result = await ai.models.generateContent({
  model: 'models/gemini-2.5-flash',
  contents: [
    {
      role: 'user',
      parts: [{ text: 'แปลงเป็นภาษาอีสาน: วันนี้อากาศดีมาก' }]
    }
  ]
})

console.log(result.candidates[0].content.parts[0].text)