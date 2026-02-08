<template>
  <button @click="start" class="bg-blue-500 px-3 py-2 rounded">
    🎤 พูด
  </button>
</template>

<script setup>
const emit = defineEmits(['result'])

const start = () => {
  const r = new webkitSpeechRecognition()
  r.lang = 'th-TH'
  r.onresult = e => emit('result', e.results[0][0].transcript)
  r.start()
}
</script>