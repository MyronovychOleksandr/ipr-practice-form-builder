<template>
  <div class="max-w-3xl mx-auto mt-10 p-6  rounded space-y-6">
    <div v-if="loading">Loading...</div>

    <template v-else>
      <div class="bg-white">
        <h1 class="text-3xl font-semibold">
          {{ form.title }}
        </h1>

        <p class="text-gray-600">
          {{ form.description }}
        </p>
      </div>

      <form @submit.prevent="submitForm" class="space-y-6">
        <div
          v-for="q in form.questions"
          :key="q.id"
          class="space-y-2 bg-white p-4 rounded border border-gray-200"
        >
          <label class="block font-medium">
            {{ q.label }}
            <span v-if="q.required" class="text-red-500">*</span>
          </label>

          <input
            v-if="q.type === 'text'"
            v-model="answers[q.id]"
            type="text"
            class="w-full border-b border-gray-400 px-3 py-2"
            :required="q.required"
            placeholder="Your answer here"
          />

          <input
            v-if="q.type === 'number'"
            v-model="answers[q.id]"
            type="number"
            class="w-full border rounded px-3 py-2"
            :required="q.required"
          />
        </div>

        <button
          type="submit"
          class="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </template>
  </div>
</template>


<script setup lang="ts">
import {ref, onMounted} from 'vue'
import {useRoute} from 'vue-router'
import {db} from '@ipr-practice/firebase'
import {doc, getDoc, addDoc, collection, serverTimestamp} from 'firebase/firestore'

const route = useRoute()
const formId = route.params.id as string

const loading = ref(true)
const form = ref<any>(null)

const answers = ref<Record<string, any>>({})

onMounted(async () => {
  const snap = await getDoc(doc(db, 'forms', formId))
  if (!snap.exists()) {
    alert('Form not found')
    return
  }

  form.value = snap.data()

  for (const q of form.value.questions) {
    answers.value[q.id] = null
  }

  loading.value = false
})

const submitForm = async () => {
  try {
    await addDoc(collection(db, 'submission'), {
      formId,
      answers: answers.value,
      createdAt: serverTimestamp(),
    })

    alert('Form submitted ✅')
  } catch (e) {
    console.error(e)
  }
}
</script>

