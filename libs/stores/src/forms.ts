import { defineStore } from 'pinia'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@ipr-practice/firebase'

export type QuestionType =
  | 'text'
  | 'number'
  | 'email'
  | 'select'
  | 'checkbox'
  | 'radio'

export interface BaseQuestion {
  id: string
  type: QuestionType
  label: string
  required: boolean
}

export interface TextQuestion extends BaseQuestion {
  type: 'text' | 'number' | 'email'
  placeholder: string
}

export interface OptionsQuestion extends BaseQuestion {
  type: 'select' | 'checkbox' | 'radio'
  options: string[]
}

export type Question = TextQuestion | OptionsQuestion

export interface FormSchema {
  id: string
  title: string
  description: string
  questions: Question[]
  published: boolean
}

export const useFormStore = defineStore('form', {
  state: (): { form: FormSchema } => ({
    form: {
      id: `form_${Date.now()}`,
      title: '',
      description: '',
      questions: [],
      published: false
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

    addQuestion(type: QuestionType = 'text') {
      const base = {
        id: `q_${Date.now()}`,
        type,
        label: 'Enter your question',
        required: false,
      }

      if (['text', 'number', 'email'].includes(type)) {
        this.form.questions.push({
          ...base,
          placeholder: 'Your answer',
        } as TextQuestion)
      } else {
        this.form.questions.push({
          ...base,
          options: ['Option 1'],
        } as OptionsQuestion)
      }
    },

    changeQuestionType(id: string, type: QuestionType) {
      const index = this.form.questions.findIndex(q => q.id === id)
      if (index === -1) return

      const old = this.form.questions[index]

      const base = {
        id: old.id,
        label: old.label,
        required: old.required,
        type,
      }

      if (['text', 'number', 'email'].includes(type)) {
        this.form.questions[index] = {
          ...base,
          placeholder: 'Your answer',
        }
      } else {
        this.form.questions[index] = {
          ...base,
          options: ['Option 1'],
        }
      }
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
        published: false
      }
    },

    publishForm() {
      this.form.published = true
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
          published: data.published || false,
        }
      } else {
        console.warn('Form not found:', formId)
      }
    }
  },
})
