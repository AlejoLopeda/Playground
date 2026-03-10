import { defineStore } from 'pinia'
import { authService } from '@/domains/auth/services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    status: 'idle'
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token)
  },
  actions: {
    async login(credentials) {
      this.status = 'loading'
      try {
        const response = await authService.login(credentials)
        this.user = response.user
        this.token = response.token
        this.status = 'success'
        return true
      } catch (error) {
        this.status = 'error'
        throw error
      }
    },
    logout() {
      this.user = null
      this.token = null
      this.status = 'idle'
    }
  }
})
