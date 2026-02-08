<template>
  <div class="mb-4">
    <label class="block mb-1 font-semibold">
      เลือกภาษาถิ่น
    </label>

    <select
      :value="modelValue"
      @change="onChange"
      class="w-full p-2 rounded text-black"
    >
      <option value="isan">อีสาน</option>
      <option value="northern">เหนือ</option>
      <option value="southern">ใต้</option>
    </select>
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

const onChange = (e) => {
  emit('update:modelValue', e.target.value)
}
</script>