import { defineStore } from 'pinia'
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth'

export const useAuth = defineStore('auth', {
  state: () => ({
    user: null,
    initialized: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async login(auth, email, password) {
      const res = await signInWithEmailAndPassword(auth, email, password)
      this.user = res.user
    },

    logout() {
      this.user = null
    },

    async getToken() {
      if (!this.user) return null
      return await this.user.getIdToken()
    },

    init(auth) {
      return new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
          this.user = user || null
          this.initialized = true
          resolve()
        })
      })
    },
  },
})
