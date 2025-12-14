import { defineStore } from 'pinia'
import type { AuthUser } from '@yoyomatch/shared'

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  loading: boolean
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    loading: false,
  }),

  actions: {
    async login(email: string, password: string) {
      this.loading = true
      try {
        const config = useRuntimeConfig()
        const response = await $fetch<{ success: boolean; data: { user: AuthUser } }>(
          `${config.public.apiBase}/auth/login`,
          {
            method: 'POST',
            body: { email, password },
            credentials: 'include',
          }
        )

        if (response.success) {
          this.user = response.data.user
          this.isAuthenticated = true
          return { success: true }
        }
        return { success: false, error: 'Erreur de connexion' }
      } catch (error: any) {
        return { success: false, error: error.data?.error?.message || 'Erreur de connexion' }
      } finally {
        this.loading = false
      }
    },

    async signup(email: string, password: string, confirmPassword: string) {
      this.loading = true
      try {
        const config = useRuntimeConfig()
        const response = await $fetch<{ success: boolean; data: { message: string; user?: AuthUser } }>(
          `${config.public.apiBase}/auth/signup`,
          {
            method: 'POST',
            body: { email, password, confirmPassword },
            credentials: 'include',
          }
        )

        if (response.success) {
          if (response.data.user) {
            this.user = response.data.user
            this.isAuthenticated = true
          }
          return { success: true, message: response.data.message }
        }
        return { success: false, error: 'Erreur d\'inscription' }
      } catch (error: any) {
        return { success: false, error: error.data?.error?.message || 'Erreur d\'inscription' }
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        const config = useRuntimeConfig()
        await $fetch(`${config.public.apiBase}/auth/logout`, {
          method: 'POST',
          credentials: 'include',
        })
      } finally {
        this.user = null
        this.isAuthenticated = false
        navigateTo('/')
      }
    },

    async fetchUser() {
      try {
        const config = useRuntimeConfig()
        const response = await $fetch<{ success: boolean; data: AuthUser }>(
          `${config.public.apiBase}/auth/me`,
          {
            credentials: 'include',
          }
        )

        if (response.success) {
          this.user = response.data
          this.isAuthenticated = true
        }
      } catch {
        this.user = null
        this.isAuthenticated = false
      }
    },
  },
})
