import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()

  // Try to fetch user if not already authenticated
  if (!authStore.isAuthenticated) {
    await authStore.fetchUser()
  }

  // Redirect to login if still not authenticated
  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }
})
