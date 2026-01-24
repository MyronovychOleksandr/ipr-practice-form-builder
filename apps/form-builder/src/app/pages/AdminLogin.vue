<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
      <h1 class="text-2xl font-bold mb-6 text-center">Admin Login</h1>

      <form @submit.prevent="login" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="admin@example.com"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="********"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p v-if="error" class="text-red-500 text-sm mt-2">{{ error }}</p>
      </form>

      <p v-if="user" class="mt-4 text-green-600 text-center">
        Вітаємо, {{ user.email }}!
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue';
import { signInWithEmailAndPassword } from 'firebase/auth';

const auth = inject('auth'); // Firebase Auth

const email = ref('');
const password = ref('');
const error = ref('');
const user = ref(null);

async function login() {
  error.value = '';

  try {
    const res = await signInWithEmailAndPassword(auth, email.value, password.value);
    console.log('vv res ', res)
    user.value = res.user;
    alert(`Успішний вхід! Користувач: ${user.value.email}`);
    // Тут можна додавати redirect на адмін-панель
  } catch (err) {
    console.error(err);
    error.value = err.message;
  }
}
</script>
