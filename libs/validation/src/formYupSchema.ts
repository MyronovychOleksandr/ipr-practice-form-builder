import * as yup from 'yup'
import { FormQuestion } from '@ipr-practice/types'

export const formYupSchema = (questions: FormQuestion[]) => {
  const shape: Record<string, yup.AnySchema> = {}

  for (const q of questions) {
    let schema: yup.AnySchema

    switch (q.type) {
      case 'text':
        schema = yup.string()
        break
      case 'email':
        schema = yup.string().email('Invalid email')
        break
      case 'number':
        schema = yup.number()
        break
      case 'checkbox':
        schema = yup.array()
        break
      case 'select':
      case 'radio':
        schema = yup.string()
        break
      default:
        schema = yup.mixed()
    }

    if (q.required) {
      schema = schema.required('This field is required')
    }

    shape[q.id] = schema
  }

  return yup.object(shape)
}
