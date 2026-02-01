<script setup lang="ts">
import { useFormStore } from '@ipr-practice/stores'
defineProps<{ question: any }>()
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
      :type="question.type"
      :placeholder="question.placeholder"
      disabled
      class="w-full border rounded px-3 py-2 bg-gray-50"
    />

    <label class="flex items-center space-x-2 text-sm">
      <input
        type="checkbox"
        :checked="question.required"
        @change="store.updateQuestion(question.id, { required: $event.target.checked })"
      />
      <span>Required</span>
    </label>
  </div>
</template>
