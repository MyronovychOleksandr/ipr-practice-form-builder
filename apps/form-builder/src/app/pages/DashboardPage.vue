<template>
  <div class="max-w-3xl mx-auto p-6 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Dashboard</h1>
      <button
        @click="createForm"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition cursor-pointer"
      >
        Create new form
      </button>
    </div>

    <div v-if="loading" class="text-gray-500">
      Loading forms...
    </div>

    <div v-else-if="!forms.length" class="text-gray-500">
      No forms created yet
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <div
        v-for="form in forms"
        :key="form.id"
        class="border rounded-lg bg-white overflow-hidden shadow hover:shadow-lg transition"
      >
        <div class="bg-gray-100 flex items-center justify-center h-32 relative">
          <img
            src="https://www.shutterstock.com/image-vector/contact-form-line-icon-write-260nw-590382827.jpg"
            alt="form placeholder"
            class="h-16 w-16"
          />

          <span
            class="absolute top-2 right-2 text-xs px-2 py-1 rounded"
            :class="form.published
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-200 text-gray-600'"
          >
            {{ form.published ? 'Published' : 'Draft' }}
          </span>
        </div>

        <div class="p-4 flex flex-col h-44">
          <div>
            <h2 class="font-medium text-lg truncate">
              {{ form.title || 'Untitled form' }}
            </h2>
            <p class="text-sm text-gray-500 mt-1 line-clamp-2">
              {{ form.description || 'No description' }}
            </p>

            <div class="text-gray-500 space-y-1 mt-2">
              <div class="text-sm">Submissions: {{ form.submissionsCount }}</div>
              <div class="text-sm" v-if="form.lastSubmittedAt">
                Last: {{ new Date(form.lastSubmittedAt.seconds * 1000).toLocaleString() }}
              </div>
            </div>
          </div>

          <!-- кнопки прижато донизу -->
          <div class="mt-auto flex justify-between gap-1 text-sm">
            <router-link
              :to="`/forms/${form.id}/edit`"
              class="block p-2 bg-blue-600 text-white rounded-lg hover:underline"
            >
              Open
            </router-link>

            <router-link
              :to="`/forms/${form.id}/submissions`"
              class="block p-2 bg-green-600 text-white rounded-lg hover:underline"
            >
              View submissions
            </router-link>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { collection, getDocs, orderBy, query, where,
  limit } from 'firebase/firestore'
import { db } from '@ipr-practice/firebase'
import { useFormStore } from '@ipr-practice/stores'
import { useRouter } from 'vue-router'

const store = useFormStore()
const router = useRouter()

interface FormListItem {
  id: string
  title: string
  description: string
  updatedAt?: any
  submissionsCount?: number
  published?: boolean
  lastSubmittedAt?: any
}

const forms = ref<FormListItem[]>([])
const loading = ref(true)

const getSubmissionsMeta = async (formId: string) => {
  const submissionsRef = collection(db, 'submission')

  const countSnap = await getDocs(
    query(submissionsRef, where('formId', '==', formId))
  )

  const lastSnap = await getDocs(
    query(
      submissionsRef,
      where('formId', '==', formId),
      orderBy('createdAt', 'desc'),
      limit(1)
    )
  )

  return {
    submissionsCount: countSnap.size,
    lastSubmittedAt: lastSnap.docs[0]?.data()?.createdAt ?? null,
  }
}

const loadForms = async () => {
  loading.value = true

  try {
    const q = query(
      collection(db, 'forms'),
      orderBy('updatedAt', 'desc')
    )

    const snapshot = await getDocs(q)

    const formsData = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as any[]

    forms.value = await Promise.all(
      formsData.map(async form => {
        const meta = await getSubmissionsMeta(form.id)

        return {
          id: form.id,
          title: form.title,
          description: form.description,
          published: form.published ?? false,
          ...meta,
        }
      })
    )
  } catch (error) {
    console.error('Failed to load forms:', error)
    forms.value = []
  } finally {
    loading.value = false
  }
}

const createForm = () => {
  store.resetForm()
  router.push('/forms/create')
}

onMounted(loadForms)
</script>
