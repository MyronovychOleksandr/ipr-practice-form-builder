<template>
  <div class="max-w-3xl mx-auto mt-10 p-6 space-y-4">
    <div v-if="loading" class="text-gray-500">Loading submissions...</div>
    <div v-else-if="!submissions.length" class="text-gray-500">No submissions yet.</div>

    <div v-else class="space-y-4">
      <div
        v-for="submission in submissions"
        :key="submission.id"
        class="bg-white p-4 rounded border border-gray-200 shadow"
      >
        <div class="text-gray-500 text-sm mb-2">
          Submitted at: {{ formatDate(submission.createdAt) }}
        </div>

        <div class="space-y-1">
          <div
            v-for="q in questionsOrder"
            :key="q.id"
            class="flex gap-2"
          >
            <span class="font-medium">{{ q.label }}:</span>
            <span>
              {{ formatAnswer(submission.answers[q.id]) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { db } from '@ipr-practice/firebase'
import { collection, query, where, getDocs, doc, getDoc, orderBy } from 'firebase/firestore'

const route = useRoute()
const formId = route.params.id as string

const loading = ref(true)
const submissions = ref<any[]>([])
const questionsOrder = ref<any[]>([])

onMounted(async () => {
  try {
    const formSnap = await getDoc(doc(db, 'forms', formId))
    if (formSnap.exists()) {
      const formData = formSnap.data()
      questionsOrder.value = formData.questions || []
    }

    const submissionsQuery = query(
      collection(db, 'submission'),
      where('formId', '==', formId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(submissionsQuery)
    submissions.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (e) {
    console.error('Error loading submissions:', e)
  } finally {
    loading.value = false
  }
})

const formatAnswer = (answer: any) => {
  if (Array.isArray(answer)) return answer.join(', ')
  return answer || '-'
}

const formatDate = (ts: any) => {
  if (!ts) return '-'
  if (ts.seconds) {
    return new Date(ts.seconds * 1000).toLocaleString()
  }
  return ts.toString()
}
</script>
