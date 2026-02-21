import { defineStore } from 'pinia'
import { authRepository } from '@ipr-practice/repositories'

export const useAuth = defineStore('auth', {
  state: () => ({
    user: null as null | any,
    initialized: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async login(email: string, password: string) {
      this.user = await authRepository.login(email, password)
    },

    async logout() {
      await authRepository.logout()
      this.user = null
    },

    async getToken() {
      return await authRepository.getToken(this.user)
    },

    init() {
      return new Promise((resolve) => {
        authRepository.onAuthStateChanged((user) => {
          this.user = user || null
          this.initialized = true
          resolve()
        })
      })
    },
  },
})
