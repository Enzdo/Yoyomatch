<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <NuxtLink to="/" class="flex items-center space-x-2">
              <span class="text-2xl">💕</span>
              <span class="text-xl font-bold gradient-text">YoyoMatch</span>
            </NuxtLink>
          </div>

          <div class="flex items-center space-x-4">
            <template v-if="!authStore.isAuthenticated">
              <NuxtLink to="/login">
                <UButton variant="ghost" color="gray">Connexion</UButton>
              </NuxtLink>
              <NuxtLink to="/signup">
                <UButton color="pink">S'inscrire</UButton>
              </NuxtLink>
            </template>
            <template v-else>
              <NuxtLink to="/dashboard">
                <UButton variant="ghost" color="gray">Dashboard</UButton>
              </NuxtLink>
              <NuxtLink to="/match">
                <UButton variant="ghost" color="gray">Match</UButton>
              </NuxtLink>
              <NuxtLink to="/chat">
                <UButton variant="ghost" color="gray">Messages</UButton>
              </NuxtLink>
              <NuxtLink v-if="authStore.user?.role === 'admin'" to="/admin">
                <UButton variant="soft" color="purple" icon="i-heroicons-shield-check">Admin</UButton>
              </NuxtLink>
              <UButton variant="ghost" color="gray" @click="authStore.logout">
                Déconnexion
              </UButton>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer v-if="$route.path !== '/'" class="bg-gray-900 text-white py-12 mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center space-x-2 mb-4">
              <span class="text-2xl">💕</span>
              <span class="text-xl font-bold">YoyoMatch</span>
            </div>
            <p class="text-gray-400">
              La plateforme de matching premium pour trouver l'amour.
            </p>
          </div>

          <div>
            <h3 class="font-semibold mb-4">Liens</h3>
            <ul class="space-y-2 text-gray-400">
              <li><NuxtLink to="/faq" class="hover:text-white">FAQ</NuxtLink></li>
              <li><NuxtLink to="/legal" class="hover:text-white">Mentions légales</NuxtLink></li>
              <li><NuxtLink to="/privacy" class="hover:text-white">Confidentialité</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h3 class="font-semibold mb-4">Contact</h3>
            <ul class="space-y-2 text-gray-400">
              <li>hello@yoyomatch.com</li>
            </ul>
          </div>

          <div>
            <h3 class="font-semibold mb-4">Suivez-nous</h3>
            <div class="flex space-x-4">
              <a href="#" class="text-gray-400 hover:text-white">Instagram</a>
              <a href="#" class="text-gray-400 hover:text-white">Twitter</a>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {{ new Date().getFullYear() }} YoyoMatch. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
</script>
