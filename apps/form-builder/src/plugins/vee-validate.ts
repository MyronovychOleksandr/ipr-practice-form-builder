import { configure, defineRule } from 'vee-validate'
import { required, email, min, max } from '@vee-validate/rules'

defineRule('required', required)
defineRule('email', email)
defineRule('min', min)
defineRule('max', max)

configure({
  validateOnInput: true,
})
