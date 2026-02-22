<script setup lang="ts">
import { TextField } from "@ipr-practice/builder-text-field"
import { OptionsField } from '@ipr-practice/builder-options-field'
import { useFormStore, QuestionType } from '@ipr-practice/stores'
import dragIcon from "./assets/drag-icon.svg?url"

const props = defineProps<{
  question: any
  isActive: boolean
}>()

const emit = defineEmits(['activate'])
const store = useFormStore()

const componentMap: Record<string, any> = {
  text: TextField,
  number: TextField,
  email: TextField,
  select: OptionsField,
  checkbox: OptionsField,
  radio: OptionsField,
}

const deleteQuestion = () => {
  store.removeQuestion(props.question.id)
}

const onTypeChange = (e: Event) => {
  const type = (e.target as HTMLSelectElement).value as QuestionType
  store.changeQuestionType(props.question.id, type)
}

</script>


<template>
  <div
    class="border rounded-lg bg-white relative pb-4"
    :class="isActive ? 'ring-2 ring-blue-500' : ''"
    @click.stop="emit('activate')"
    :data-test-id="`question-${question.id}`"
  >
    <div
      class="drag-handle absolute -left-5 top-3 cursor-grab text-gray-400 hover:text-gray-600 p-1 bg-white hover:bg-gray-200 border rounded-lg transition"
      title="Drag question"
    >
      <img :src="dragIcon" alt="Drag icon" class="w-4 h-6">
    </div>

    <div
      v-if="isActive"
      class="px-4 py-2 border-b bg-gray-50 flex items-center justify-between gap-3"
    >
      <select
        :value="question.type"
        @change="onTypeChange"
        class="border rounded px-3 py-1 text-sm"
        :data-test-id="`type-select-${question.id}`"
      >
        <option value="text">Text</option>
        <option value="number">Number</option>
        <option value="email">Email</option>
        <option value="select">Select</option>
        <option value="checkbox">Checkbox</option>
        <option value="radio">Radio</option>
      </select>

      <button
        @click.stop="deleteQuestion"
        class="
          text-gray-400
          hover:text-red-500
          transition
        "
        title="Delete question"
      >
        🗑
      </button>
    </div>

    <component
      :is="componentMap[question.type]"
      :question="question"
    />
  </div>
</template>



