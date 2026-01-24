<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-slate-800 text-white px-6 py-4">
      <nav class="flex gap-4">
        <RouterLink to="/builder" class="hover:underline">
          Form Builder
        </RouterLink>
        <RouterLink to="/dashboard" class="hover:underline">
          Dashboard
        </RouterLink>
      </nav>
    </header>

    <main class="flex-1 p-6 bg-slate-50">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import {firebase} from "@ipr-practice/firebase";


console.log(firebase)
</script>
