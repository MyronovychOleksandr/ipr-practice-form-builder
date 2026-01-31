import { defineStore } from 'pinia'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@ipr-practice/firebase'

export interface TextQuestion {
  id: string
  type: 'text'
  label: string
  placeholder: string
  required: boolean
}

export interface FormSchema {
  id: string
  title: string
  description: string
  questions: TextQuestion[]
}

export const useFormStore = defineStore('form', {
  state: (): { form: FormSchema } => ({
    form: {
      id: `form_${Date.now()}`,
      title: '',
      description: '',
      questions: [],
    },
  }),
  persist: true,
  actions: {
    setTitle(title: string) {
      this.form.title = title
    },

    setDescription(description: string) {
      this.form.description = description
    },

    addTextQuestion() {
      this.form.questions.push({
        id: `q_${Date.now()}`,
        type: 'text',
        label: 'Question',
        placeholder: 'Question with short answer',
        required: false,
      })
    },

    updateQuestion(
      id: string,
      payload: Partial<TextQuestion>
    ) {
      const q = this.form.questions.find(q => q.id === id)
      if (q) Object.assign(q, payload)
    },

    removeQuestion(id: string) {
      this.form.questions = this.form.questions.filter(
        q => q.id !== id
      )
    },

    resetForm() {
      this.form = {
        id: `form_${Date.now()}`,
        title: '',
        description: '',
        questions: [],
      }
    },

    async loadForm(formId: string) {
      const docRef = doc(db, 'forms', formId)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data() as Omit<FormSchema, 'id'>
        this.form = {
          id: formId,
          title: data.title,
          description: data.description,
          questions: data.questions || [],
        }
      } else {
        console.warn('Form not found:', formId)
      }
    }
  },
})
