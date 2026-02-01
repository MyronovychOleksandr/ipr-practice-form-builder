export type FieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'select'
  | 'radio'
  | 'checkbox'

export interface FormQuestion {
  id: string
  label: string
  type: FieldType
  required?: boolean
  options?: string[]
}
