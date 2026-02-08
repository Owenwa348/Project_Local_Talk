<template>
  <div class="mt-6">
    <label class="block mb-1 font-semibold">
      ผลลัพธ์ภาษาถิ่น
    </label>

    <div
      class="bg-gray-800 p-4 rounded min-h-[80px]"
      v-if="text"
    >
      {{ text }}
    </div>

    <div
      class="text-gray-400 italic"
      v-else
    >
      ยังไม่มีผลลัพธ์
    </div>
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: ''
  }
})
</script>