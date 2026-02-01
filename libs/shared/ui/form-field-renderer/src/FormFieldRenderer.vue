<template>
  <div class="space-y-2">
    <label class="block font-medium">
      {{ field.label }}
      <span v-if="field.required" class="text-red-500">*</span>
    </label>

    <Field
      v-if="isInput"
      :name="field.id"
      :type="field.type"
      class="w-full border px-3 py-2 rounded"
    />

    <Field
      v-else-if="field.type === 'select'"
      as="select"
      :name="field.id"
      class="w-full border px-3 py-2 rounded"
    >
      <option disabled value="">Select an option</option>
      <option
        v-for="(opt, i) in field.options"
        :key="i"
        :value="opt"
      >
        {{ opt }}
      </option>
    </Field>

    <div v-else-if="field.type === 'radio'" class="space-y-2">
      <label
        v-for="(opt, i) in field.options"
        :key="i"
        class="flex gap-2"
      >
        <Field
          type="radio"
          :name="field.id"
          :value="opt"
        />
        {{ opt }}
      </label>
    </div>

    <div v-else-if="field.type === 'checkbox'" class="space-y-2">
      <label
        v-for="(opt, i) in field.options"
        :key="i"
        class="flex gap-2"
      >
        <Field
          type="checkbox"
          :name="field.id"
          :value="opt"
        />
        {{ opt }}
      </label>
    </div>

    <ErrorMessage
      :name="field.id"
      class="text-sm text-red-500"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Field, ErrorMessage } from 'vee-validate'
import { FormQuestion } from '@ipr-practice/types'

const props = defineProps<{
  field: FormQuestion
}>()

const isInput = computed(() =>
  ['text', 'email', 'number'].includes(props.field.type)
)
</script>
