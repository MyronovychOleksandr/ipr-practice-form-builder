<script setup lang="ts">
import { TextField } from "@ipr-practice/builder-text-field"
import { useFormStore } from '@ipr-practice/stores'

const props = defineProps<{
  question: any
  isActive: boolean
}>()

const emit = defineEmits(['activate'])
const store = useFormStore()

const componentMap: Record<string, any> = {
  text: TextField,
  number: TextField,
}

const deleteQuestion = () => {
  store.removeQuestion(props.question.id)
}
</script>


<template>
  <div
    class="border rounded-lg bg-white relative"
    :class="isActive ? 'ring-2 ring-blue-500' : ''"
    @click.stop="emit('activate')"
  >
    <!-- DRAG HANDLE -->
    <div
      class="drag-handle absolute -left-3 top-3 cursor-grab text-gray-400 hover:text-gray-600"
      title="Drag question"
    >
      ☰
    </div>

    <!-- HEADER (АКТИВНЕ) -->
    <div
      v-if="isActive"
      class="px-4 py-2 border-b bg-gray-50 flex items-center justify-between gap-3"
    >
      <select
        v-model="question.type"
        class="border rounded px-3 py-1 text-sm"
      >
        <option value="text">Text</option>
        <option value="number">Number</option>
      </select>

      <!-- DELETE ICON -->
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

    <!-- FIELD -->
    <component
      :is="componentMap[question.type]"
      :question="question"
    />
  </div>
</template>



