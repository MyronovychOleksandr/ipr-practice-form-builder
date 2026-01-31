<template>
  <div class="max-w-3xl mx-auto p-6 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Dashboard</h1>
      <button @click="createForm" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition cursor-pointer">
        Додати нову форму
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
        <div class="bg-gray-100 flex items-center justify-center h-32">
          <img
            src="https://www.shutterstock.com/image-vector/contact-form-line-icon-write-260nw-590382827.jpg"
            alt="form placeholder"
            class="h-16 w-16"
          />
        </div>

        <div class="p-4 flex flex-col justify-between h-40">
          <div>
            <h2 class="font-medium text-lg">
              {{ form.title || 'Untitled form' }}
            </h2>
            <p class="text-sm text-gray-500 mt-1">
              {{ form.description || 'No description' }}
            </p>
          </div>

          <div class="flex items-center justify-between mt-4 text-sm text-gray-500">
            <span>Submissions: {{ form.submissionsCount ?? 0 }}</span>
            <router-link
              :to="`/forms/${form.id}/edit`"
              class="text-blue-600 hover:underline cursor-pointer"
            >
              Open
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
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
}

const forms = ref<FormListItem[]>([])
const loading = ref(true)

const loadForms = async () => {
  loading.value = true

  const q = query(
    collection(db, 'forms'),
    orderBy('updatedAt', 'desc')
  )

  const snapshot = await getDocs(q)

  forms.value = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  })) as FormListItem[]

  loading.value = false
}

const createForm = () => {
  store.resetForm()
  router.push('/forms/create')
}

onMounted(loadForms)
</script>
