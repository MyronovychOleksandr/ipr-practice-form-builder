<template>
  <div class="max-w-3xl mx-auto mt-8 p-6 bg-white rounded shadow">
    <h1 class="text-2xl font-bold mb-4">Form Builder</h1>

    <!-- Form title & description -->
    <div class="mb-6 space-y-2">
      <input
        v-model="form.title"
        type="text"
        placeholder="Form Title"
        class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <textarea
        v-model="form.description"
        placeholder="Form Description"
        class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      ></textarea>
    </div>

    <!-- Add field -->
    <div class="mb-6 flex space-x-2">
      <select v-model="newFieldType" class="border rounded px-3 py-2">
        <option value="" disabled>Select field type</option>
        <option value="text">Text</option>
        <option value="number">Number</option>
        <option value="email">Email</option>
        <option value="select">Select</option>
        <option value="checkbox">Checkbox</option>
        <option value="radio">Radio</option>
      </select>
      <button
        @click="addField"
        class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
      >
        Add Field
      </button>
    </div>

    <!-- Fields list with drag-and-drop -->
    <draggable v-model="form.fields" item-key="id" class="space-y-4">
      <template #item="{ element: field, index }">
        <div
          class="border rounded p-3 flex justify-between items-center bg-gray-50"
        >
          <div>
            <span class="font-semibold mr-2">{{ index + 1 }}.</span>
            <span>{{ field.type }}</span>
          </div>
          <button
            @click="removeField(index)"
            class="text-red-500 hover:text-red-700"
          >
            Remove
          </button>
        </div>
      </template>
    </draggable>


    <!-- Save buttons -->
    <div class="mt-6 flex space-x-2">
      <button
        @click="saveForm('draft')"
        class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
      >
        Save Draft
      </button>
      <button
        @click="saveForm('publish')"
        class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Publish
      </button>
    </div>

    <!-- Output -->
    <pre class="mt-6 bg-gray-100 p-3 rounded">{{ form }}</pre>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import draggable from 'vuedraggable'

interface Field {
  id: number
  type: string
}

interface Form {
  title: string
  description: string
  fields: Field[]
}

const form = reactive<Form>({
  title: '',
  description: '',
  fields: [],
})

const newFieldType = ref<string>('')

let nextId = 1

const addField = () => {
  if (!newFieldType.value) return
  form.fields.push({ id: nextId++, type: newFieldType.value })
  newFieldType.value = ''
}

const removeField = (index: number) => {
  form.fields.splice(index, 1)
}

const saveForm = (status: 'draft' | 'publish') => {
  alert(`Form ${status}! Check console.`)
  console.log({ ...form, status })
}
</script>

<style scoped>
/* додаткові стилі можна додати за потребою */
</style>
