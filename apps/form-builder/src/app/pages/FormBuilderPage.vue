<script setup lang="ts">
import { ref } from 'vue'
import draggable from 'vuedraggable'
import { useFormStore } from '@ipr-practice/stores'
import {FieldRenderer} from "@ipr-practice/builder-field-renderer"

import { db } from '@ipr-practice/firebase'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'

const store = useFormStore()

const activeQuestionId = ref<string | null>(null)

const addQuestion = () => {
  store.addTextQuestion()
  activeQuestionId.value =
    store.form.questions.at(-1)!.id
}

const saveForm = async () => {
  try {
    const formId = store.form.id

    await setDoc(doc(db, 'forms', formId), {
      ...store.form,
      updatedAt: serverTimestamp(),
    })
    alert('Form saved ✅')
  } catch (e) {
    console.error(e)
  }
}
</script>


<template>
  <div class="max-w-3xl mx-auto mt-8 p-6 space-y-6 bg-gray-100">

    <input
      :value="store.form.title"
      @input="store.setTitle($event.target.value)"
      placeholder="Form title"
      class="w-full text-2xl font-medium outline-none"
    />

    <textarea
      :value="store.form.description"
      @input="store.setDescription($event.target.value)"
      placeholder="Form description"
      class="w-full border rounded px-3 py-2"
    />

    <draggable
      v-model="store.form.questions"
      item-key="id"
      class="space-y-4"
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

    <div class="w-full flex justify-between">
      <button
        @click="saveForm"
        class="bg-blue-600 text-white px-4 py-2 rounded cursror-pointer"
      >
        Save
      </button>

      <button
        @click="addQuestion"
        class="bg-green-500 text-white px-4 py-2 rounded cursror-pointer"
      >
        Add question
      </button>
    </div>

    <pre class="bg-white p-3 rounded text-xs">
{{ store.form }}
    </pre>
  </div>
</template>

