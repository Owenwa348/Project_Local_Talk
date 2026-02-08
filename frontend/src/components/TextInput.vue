<template>
  <div class="mb-4">
    <label class="block mb-1 font-semibold">
      พิมพ์ข้อความภาษากลาง
    </label>

    <textarea
      :value="modelValue"
      @input="onInput"
      rows="4"
      placeholder="เช่น วันนี้อากาศดีมาก อยากไปเที่ยว"
      class="w-full p-3 rounded text-black"
    />
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

const onInput = (e) => {
  emit('update:modelValue', e.target.value)
}
</script>