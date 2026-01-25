<script setup lang="ts">
import { useFormStore } from '@ipr-practice/stores'

const props = defineProps<{ question: any }>()
const store = useFormStore()
</script>

<template>
  <div class="p-4 space-y-3">
    <input
      :value="question.label"
      @input="store.updateQuestion(question.id, { label: $event.target.value })"
      class="w-full text-lg font-medium outline-none"
    />

    <input
      :value="question.placeholder"
      @input="store.updateQuestion(question.id, { placeholder: $event.target.value })"
      class="w-full border-b outline-none text-gray-500"
    />

    <label class="flex items-center space-x-2 text-sm">
      <input
        type="checkbox"
        :checked="question.required"
        @change="store.updateQuestion(question.id, { required: $event.target.checked })"
      />
      <span>Обовʼязкове</span>
    </label>
  </div>
</template>
