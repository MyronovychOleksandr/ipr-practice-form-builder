<script setup lang="ts">
import FormEditor from './FormEditor.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const formId = route.params.id as string
</script>

<template>
  <FormEditor :formId="formId" />
</template>
