import dotenv from 'dotenv'
dotenv.config()

import { GoogleGenAI } from '@google/genai'

if (!process.env.GOOGLE_API_KEY) {
  throw new Error('❌ GOOGLE_API_KEY is missing in .env')
}

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY
})

/**
 * รองรับหลายภาษา / หลายโหมด
 * @param {string} text - ข้อความต้นฉบับ
 * @param {string} mode - โหมดภาษา
 */
export async function translateText(text, mode = 'raw') {
  const prompts = {
    isan: `แปลงเป็นภาษาอีสานแบบเป็นธรรมชาติ: ${text}`,
    thai: `แปลงเป็นภาษาไทยทางการ: ${text}`,
    english: `Translate to English: ${text}`,
    lao: `แปลเป็นภาษาลาว: ${text}`,
    friendly: `เขียนใหม่ให้เป็นกันเอง: ${text}`,
    formal: `เขียนใหม่ให้เป็นทางการ: ${text}`,
    raw: text
  }

  const prompt = prompts[mode] || text

  const result = await ai.models.generateContent({
    model: 'models/gemini-2.5-flash',
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }]
      }
    ]
  })

  return result.candidates?.[0]?.content?.parts?.[0]?.text || ''
}