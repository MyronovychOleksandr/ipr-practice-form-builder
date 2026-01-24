import { defineStore } from 'pinia';
import { signInWithEmailAndPassword } from 'firebase/auth';

export const useAuth = defineStore('users', {
  state: () => ({
    user: null,
  }),

  actions: {
    async registerUser(auth, login, password) {
      try {
        const res = await signInWithEmailAndPassword(auth, login, password);
        this.user = res.user
        alert(`Welcome back ${this.user.email}!`)
      } catch (error) {
        alert(error)
        return error
      }
    },
  },
})
