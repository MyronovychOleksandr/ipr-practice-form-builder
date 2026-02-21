<template>
  <div class="min-h-screen flex flex-col">
    <header
      v-if="isAuth"
      class="flex justify-between items-center bg-slate-800 text-white px-6 py-4"
    >
      <nav class="flex gap-4">
        <RouterLink to="/dashboard" class="hover:underline">
          Dashboard
        </RouterLink>
      </nav>
      <div>
        <button
          @click="handleLogout">Log out</button>
      </div>
    </header>

    <main class="flex-1 p-6 bg-slate-50">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed  } from "vue"
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuth } from '@ipr-practice/stores'

const authStore = useAuth()
const router = useRouter()

const isAuth = computed(() => !!authStore.user?.uid)

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>
