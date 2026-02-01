<template>
  <div class="max-w-3xl mx-auto mt-10 p-6 rounded space-y-6">
    <div v-if="loading">Loading...</div>

    <template v-else>
      <div class="bg-white space-y-2">
        <h1 class="text-3xl font-semibold">
          {{ form.title }}
        </h1>

        <p class="text-gray-600">
          {{ form.description }}
        </p>
      </div>

      <Form
        :initial-values="initialValues"
        :validation-schema="schema"
        @submit="submitForm"
        class="space-y-6"
      >
        <FormFieldRenderer
          v-for="q in form.questions"
          :key="q.id"
          :field="q"
        />

        <button
          type="submit"
          class="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Submit
        </button>
      </Form>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Form } from 'vee-validate'
import {
  doc,
  getDoc,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '@ipr-practice/firebase'
import { FormQuestion } from '@ipr-practice/types'
import { FormFieldRenderer } from '@ipr-practice/form-field-renderer'
import { formYupSchema } from '@ipr-practice/validation'


const route = useRoute()
const formId = route.params.id as string

const loading = ref(true)
const form = ref<{ title: string; description: string; questions: FormQuestion[] } | null>(null)

const initialValues = computed(() => {
  if (!form.value) return {}

  return Object.fromEntries(
    form.value.questions.map(q => [
      q.id,
      q.type === 'checkbox' ? [] : '',
    ])
  )
})

const schema = computed(() => {
  if (!form.value) return undefined
  return formYupSchema(form.value.questions)
})

onMounted(async () => {
  const snap = await getDoc(doc(db, 'forms', formId))

  if (!snap.exists()) {
    alert('Form not found')
    return
  }

  form.value = snap.data() as any
  loading.value = false
})

const submitForm = async (values: Record<string, any>) => {
  await addDoc(collection(db, 'submission'), {
    formId,
    answers: values,
    createdAt: serverTimestamp(),
  })

  alert('Form submitted ✅')
}
</script>
