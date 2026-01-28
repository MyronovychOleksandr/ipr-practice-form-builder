import { defineStore } from 'pinia'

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
        label: 'Запитання',
        placeholder: 'Текст запитання з короткими відповідями',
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

  },
})
