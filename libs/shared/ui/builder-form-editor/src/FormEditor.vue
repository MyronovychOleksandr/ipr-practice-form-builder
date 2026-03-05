<script setup lang="ts">
import { ref } from 'vue'
import draggable from 'vuedraggable'
import { useFormStore } from '@ipr-practice/stores'
import { FieldRenderer } from '@ipr-practice/builder-field-renderer'
import { serverTimestamp } from 'firebase/firestore'
import { onMounted } from 'vue'
import addIcon from "./assets/add-button.svg?url"
import { formsRepository } from '@ipr-practice/repositories'

interface Props {
  formId?: string
}

const props = defineProps<Props>()

const store = useFormStore()
const activeQuestionId = ref<string | null>(null)
const loading = ref(true)
const isSaving = ref(false)
const copied = ref(false)

const addQuestion = () => {
  store.addQuestion('text')
  activeQuestionId.value = store.form.questions.at(-1)!.id
}

const saveForm = async (publish = false) => {
  if (isSaving.value) return

  try {
    isSaving.value = true

    if (publish) {
      store.publishForm()
    }

    await formsRepository.saveForm({
      ...store.form,
      updatedAt: serverTimestamp(),
    })

    alert(publish ? 'Form published' : 'Form saved')
  } catch (e) {
    console.error(e)
  } finally {
    isSaving.value = false
  }
}


const copyLink = async () => {
  const link = `http://localhost:4200/form/${store.form.id}`
  await navigator.clipboard.writeText(link)

  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}

onMounted(async () => {
  if (props.formId) {
    await store.loadForm(props.formId)
  }
  loading.value = false
})
</script>

<template>
  <div class="max-w-3xl mx-auto mt-8 p-6 space-y-6 bg-gray-100 rounded-lg shadow-md">
    <div v-if="loading" class="text-gray-500">Loading form...</div>
    <div v-else>
      <input
        :value="store.form.title"
        @input="store.setTitle($event.target.value)"
        placeholder="Put your form title"
        class="w-full border rounded px-3 py-2 text-2xl font-medium outline-none mb-4"
      />

      <textarea
        :value="store.form.description"
        @input="store.setDescription($event.target.value)"
        placeholder="Put your form description"
        class="w-full border rounded px-3 py-2 outline-none"
      />

      <draggable
        v-model="store.form.questions"
        item-key="id"
        class="space-y-4 pb-4"
        handle=".drag-handle"
        ghost-class="opacity-50"
      >
        <template #item="{ element: q }">
          <FieldRenderer
            :question="q"
            :is-active="q.id === activeQuestionId"
            @activate="activeQuestionId = q.id"
          />
        </template>
      </draggable>
      <div class="w-full flex justify-center mb-6">
        <img :src="addIcon" alt="add icon" class="w-6 h-6 cursor-pointer" @click="addQuestion">
      </div>
      <div class="w-full flex justify-between items-center gap-4">
        <button
          @click="saveForm(false)"
          :disabled="isSaving"
          class="px-4 py-2 rounded text-white min-w-[110px]"
          :class="isSaving
      ? 'bg-blue-300 cursor-not-allowed'
      : 'bg-blue-600'"
        >
          Save
        </button>

        <button
          v-if="!store.form.published"
          @click="saveForm(true)"
          :disabled="isSaving"
          class="px-4 py-2 rounded text-white min-w-[110px]"
          :class="isSaving
            ? 'bg-green-300 cursor-not-allowed'
            : 'bg-green-600'"
        >
          Publish
        </button>

        <button
          v-else
          disabled
          class="px-4 py-2 rounded bg-gray-400 text-white cursor-not-allowed min-w-[110px]"
        >
          Published
        </button>

        <button
          @click="copyLink"
          :disabled="!store.form.published || isSaving"
          class="px-4 py-2 rounded border min-w-[110px]"
          :class="store.form.published
          ? 'border-blue-600 text-blue-600'
          : 'border-gray-300 text-gray-400 cursor-not-allowed'"
        >
          {{ copied ? 'Copied!' : 'Copy link' }}
        </button>

        <router-link
          :to="store.form.published && !isSaving ? `/form/${store.form.id}` : null"
          class="block p-2 rounded-lg"
          :class="store.form.published && !isSaving
            ? 'bg-green-600 text-white hover:underline'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed pointer-events-none'"
        >
         Go to form
        </router-link>
      </div>
    </div>

  </div>
</template>
