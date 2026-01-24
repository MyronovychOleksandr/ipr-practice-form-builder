export const firebase = 'firebase';
// libs/firebase/src/index.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Твоя конфігурація з Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAlkBamsVjiMen3fHj8G9TXrcvZDgxI8Xs",
  authDomain: "form-builder-web-27aab.firebaseapp.com",
  projectId: "form-builder-web-27aab",
  storageBucket: "form-builder-web-27aab.firebasestorage.app",
  messagingSenderId: "363219743977",
  appId: "1:363219743977:web:1d01659cee13a04fe6ac78",
  measurementId: "G-16LNFKYPEQ"
};

// Ініціалізація Firebase
const app = initializeApp(firebaseConfig);

// Експортуємо сервіси
export const db = getFirestore(app);   // Firestore для збереження даних
export const auth = getAuth(app);      // Auth для логіну адміна
