<template>
  <div class="py-12 px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
      <h1 class="text-4xl font-black tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
        Investissez dans votre <span class="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">bonheur</span>
      </h1>
      <p class="text-xl text-gray-500 dark:text-gray-400">
        Pas d'abonnement caché, pas de renouvellement automatique surprise. Juste des rencontres de qualité.
      </p>
    </div>

    <!-- Pricing Cards -->
    <div class="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
      
      <!-- One Night Plan -->
      <div class="relative group">
        <div class="absolute inset-0 bg-purple-200 dark:bg-purple-900/20 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300"></div>
        <UCard class="relative border-2 border-purple-100 dark:border-purple-900 bg-white dark:bg-gray-900 h-full transform transition-transform duration-300 group-hover:-translate-y-1">
          <div class="p-2">
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-4">
              <span class="text-3xl">🔥</span>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white">One Night</h2>
            <p class="text-gray-500 dark:text-gray-400 mt-2">Pour des rencontres spontanées sans prise de tête.</p>
            
            <div class="my-8 flex items-baseline">
              <span class="text-4xl font-extrabold text-gray-900 dark:text-white">19€</span>
              <span class="text-gray-500 ml-2">/ mois</span>
            </div>

            <UButton 
              block 
              size="xl" 
              color="purple" 
              variant="outline"
              class="mb-8 group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20"
              :loading="loadingOneNight"
              @click="subscribe('one_night')"
            >
              Choisir One Night
            </UButton>

            <ul class="space-y-4">
              <li class="flex items-start">
                <UIcon name="i-heroicons-check" class="w-5 h-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">1 match toutes les 2 semaines</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check" class="w-5 h-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Matching par affinités</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check" class="w-5 h-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Anonymat garanti</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check" class="w-5 h-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Annulation facile</span>
              </li>
            </ul>
          </div>
        </UCard>
      </div>

      <!-- One Match Plan (Recommended) -->
      <div class="relative group">
        <!-- Recommended Badge -->
        <div class="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span class="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg shadow-pink-500/30">
            LE PLUS POPULAIRE
          </span>
        </div>
        
        <div class="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl opacity-10 dark:opacity-20 transform -rotate-1 group-hover:-rotate-2 transition-transform duration-300"></div>
        <UCard class="relative border-2 border-pink-500 dark:border-pink-500/50 bg-white dark:bg-gray-900 h-full transform transition-transform duration-300 group-hover:-translate-y-1 shadow-xl shadow-pink-500/10">
          <div class="p-2">
            <div class="w-12 h-12 bg-pink-100 dark:bg-pink-900/50 rounded-xl flex items-center justify-center mb-4">
              <span class="text-3xl">💕</span>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white">One Match</h2>
            <p class="text-gray-500 dark:text-gray-400 mt-2">Pour trouver l'amour de votre vie, le vrai.</p>
            
            <div class="my-8 flex items-baseline">
              <span class="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">29€</span>
              <span class="text-gray-500 ml-2">/ mois</span>
            </div>

            <UButton 
              block 
              size="xl" 
              color="pink" 
              class="mb-8 shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-shadow"
              :loading="loadingOneMatch"
              @click="subscribe('one_match')"
            >
              Je veux trouver l'amour
            </UButton>

            <ul class="space-y-4">
              <li class="flex items-start">
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-900 dark:text-white font-medium">1 Match de haute qualité / mois</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Algorithme de compatibilité avancé</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Second round gratuit si refus</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Support prioritaire 24/7</span>
              </li>
              <li class="flex items-start">
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
                <span class="text-gray-600 dark:text-gray-300">Accès aux événements exclusifs</span>
              </li>
            </ul>
          </div>
        </UCard>
      </div>
    </div>

    <!-- FAQ / Trust -->
    <div class="max-w-3xl mx-auto mt-20 text-center space-y-8">
      <div class="flex justify-center gap-8 text-gray-400">
        <div class="flex items-center gap-2">
          <UIcon name="i-heroicons-lock-closed" class="w-5 h-5" />
          <span>Paiement sécurisé</span>
        </div>
        <div class="flex items-center gap-2">
          <UIcon name="i-heroicons-arrow-path" class="w-5 h-5" />
          <span>Annulation à tout moment</span>
        </div>
      </div>
      <p class="text-sm text-gray-500">
        Les paiements sont traités par Stripe. Vos informations bancaires ne sont jamais stockées sur nos serveurs.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  middleware: 'auth',
})

useHead({
  title: 'Tarifs - YoyoMatch',
})

const authStore = useAuthStore()
const config = useRuntimeConfig()

const loadingOneMatch = ref(false)
const loadingOneNight = ref(false)

async function subscribe(plan: 'one_match' | 'one_night') {
  if (plan === 'one_match') {
    loadingOneMatch.value = true
  } else {
    loadingOneNight.value = true
  }

  try {
    const response = await $fetch<{ success: boolean; data: { url: string } }>(
      `${config.public.apiBase}/payment/create-session`,
      {
        method: 'POST',
        body: { type: plan },
        credentials: 'include',
      }
    )

    if (response.success && response.data.url) {
      window.location.href = response.data.url
    }
  } catch (error) {
    console.error('Payment error:', error)
  } finally {
    loadingOneMatch.value = false
    loadingOneNight.value = false
  }
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.8s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
