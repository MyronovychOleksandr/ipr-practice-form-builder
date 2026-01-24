<template>
  <div>
    <h2>Firebase Test</h2>
    <p v-if="user">Користувач: {{ user.email }}</p>
    <p v-else>Немає користувача</p>
    <button @click="signIn">Увійти</button>
    <button @click="addData">Додати дані в Firestore</button>
  </div>
</template>

<script setup>
import { inject, ref } from 'vue';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';

const auth = inject('auth'); // Firebase Auth
const db = inject('db');     // Firestore

const user = ref(null);

// Функція входу через Firebase Auth
async function signIn() {
  try {
    const res = await signInWithEmailAndPassword(auth, 'test@example.com', '123456');
    user.value = res.user;
    alert('Успішний вхід!');
  } catch (err) {
    alert('Помилка входу: ' + err.message);
  }
}

// Функція додавання даних у Firestore
async function addData() {
  try {
    const docRef = await addDoc(collection(db, 'tests'), {
      message: 'Hello Firebase!',
      createdAt: new Date()
    });
    alert('Дані додано! ID: ' + docRef.id);
  } catch (err) {
    alert('Помилка додавання даних: ' + err.message);
  }
}
</script>
