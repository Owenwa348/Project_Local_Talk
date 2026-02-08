<template>
  <div class="min-h-screen bg-gray-900 text-white p-6 max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">🗣️ Local Talk</h1>

    <LanguageSelector v-model="mode" />
    <TextInput v-model="text" />
    <VoiceInput @result="text = $event" />

    <button
      class="bg-green-500 hover:bg-green-600 px-4 py-2 rounded mt-4"
      @click="translate"
    >
      แปลงภาษา
    </button>

    <ResultBox :text="result" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import LanguageSelector from '../components/LanguageSelector.vue'
import TextInput from '../components/TextInput.vue'
import ResultBox from '../components/ResultBox.vue'
import VoiceInput from '../components/VoiceInput.vue'
import { translateText } from '../services/translateService'

const text = ref('')
const result = ref('')
const mode = ref('isan')

const translate = async () => {
  try {
    const data = await translateText(text.value, mode.value)
    result.value = data.result
  } catch (e) {
    console.error(e)
    alert('แปลไม่สำเร็จ')
  }
}

</script>