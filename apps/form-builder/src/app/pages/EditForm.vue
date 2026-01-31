<script setup lang="ts">
import { useRoute } from 'vue-router'
import {FormEditor} from "@ipr-practice/builder-form-editor"

const route = useRoute()
const formId = route.params.id as string
</script>

<template>
  <FormEditor :formId="formId" />
</template>
