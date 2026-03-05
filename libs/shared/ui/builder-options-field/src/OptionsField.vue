<script setup lang="ts">
import { useFormStore } from '@ipr-practice/stores'
const props = defineProps<{ question: any }>()
const store = useFormStore()

const addOption = () => {
  store.updateQuestion(props.question.id, {
    options: [...props.question.options, `Option ${props.question.options.length + 1}`],
  })
}

const updateOption = (index: number, value: string) => {
  const options = [...props.question.options]
  options[index] = value
  store.updateQuestion(props.question.id, { options })
}
</script>

<template>
  <div class="p-4 space-y-3">
    <input
      :placeholder="question.label"
      :data-test-id="`question-label-${question.id}`"
      @input="store.updateQuestion(question.id, { label: $event.target.value })"
      class="w-full text-lg font-medium outline-none"
    />

    <div class="space-y-2">
      <div
        v-for="(opt, i) in question.options"
        :key="i"
        class="flex items-center gap-2"
      >
        <input disabled :type="question.type === 'select' ? 'radio' : question.type" />
        <input
          :value="opt"
          :data-test-id="`question-option-${question.id}-${i}`"
          @input="updateOption(i, $event.target.value)"
          class="border rounded px-2 py-1 w-full"
        />
      </div>
    </div>

    <button
      @click="addOption"
      class="text-sm text-blue-600 hover:underline"
    >
      + Add option
    </button>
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
