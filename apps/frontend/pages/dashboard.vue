<template>
  <div class="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
    <!-- Welcome Header -->
    <div class="mb-10 animate-fade-in">
      <h1 class="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">
        Bienvenue, {{ authStore.user?.profile?.firstName || 'vous' }} !
      </h1>
      <p class="text-gray-600 dark:text-gray-300 mt-2 text-lg">
        Prêt à trouver votre âme sœur aujourd'hui ?
      </p>
    </div>

    <!-- Main Grid -->
    <div class="grid lg:grid-cols-3 gap-8">
      
      <!-- Left Column: Status & Quick Actions -->
      <div class="lg:col-span-2 space-y-8">
        
        <!-- Action Cards Grid -->
        <div class="grid sm:grid-cols-2 gap-4">
          <!-- Profile Status -->
          <UCard class="hover:ring-2 hover:ring-pink-500 transition-all duration-300 cursor-pointer group" @click="navigateTo('/profile')">
            <div class="flex items-start justify-between">
              <div>
                <div class="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg inline-block group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-user" class="w-6 h-6 text-pink-500" />
                </div>
                <h3 class="font-semibold mt-3">Mon Profil</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {{ authStore.user?.profile ? 'Complété à 100%' : 'À compléter' }}
                </p>
              </div>
              <UIcon v-if="authStore.user?.profile" name="i-heroicons-check-circle" class="w-6 h-6 text-green-500" />
              <UIcon v-else name="i-heroicons-exclamation-circle" class="w-6 h-6 text-orange-500 animate-pulse" />
            </div>
            <div v-if="!authStore.user?.profile" class="mt-4">
               <UProgress :value="30" color="orange" size="xs" />
            </div>
            <div v-else class="mt-4">
               <UProgress :value="100" color="green" size="xs" />
            </div>
          </UCard>

          <!-- Quiz Status -->
          <UCard class="hover:ring-2 hover:ring-purple-500 transition-all duration-300 cursor-pointer group" @click="navigateTo('/quiz')">
            <div class="flex items-start justify-between">
              <div>
                <div class="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg inline-block group-hover:scale-110 transition-transform">
                  <UIcon name="i-heroicons-sparkles" class="w-6 h-6 text-purple-500" />
                </div>
                <h3 class="font-semibold mt-3">Test de Personnalité</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {{ authStore.user?.hasCompletedQuiz ? 'Algorithme calibré' : 'Calibrez l\'algorithme' }}
                </p>
              </div>
              <UIcon v-if="authStore.user?.hasCompletedQuiz" name="i-heroicons-check-circle" class="w-6 h-6 text-green-500" />
            </div>
          </UCard>

           <!-- Subscription Status -->
          <UCard class="sm:col-span-2 hover:ring-2 hover:ring-yellow-500 transition-all duration-300 cursor-pointer group bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900" @click="navigateTo('/pricing')">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                <div class="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg group-hover:rotate-12 transition-transform">
                  <UIcon name="i-heroicons-star" class="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <h3 class="font-semibold">Abonnement Premium</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ authStore.user?.subscriptionActive ? `Formule ${getSubscriptionLabel()}` : 'Débloquez toutes les fonctionnalités' }}
                  </p>
                </div>
              </div>
              <UButton v-if="!authStore.user?.subscriptionActive" color="yellow" variant="soft" size="sm">
                Voir les offres
              </UButton>
              <UBadge v-else color="yellow" variant="subtle">Actif</UBadge>
            </div>
          </UCard>
        </div>

        <!-- Current Match Card (Hero) -->
        <UCard class="overflow-hidden border-2 border-pink-100 dark:border-pink-900/30">
          <div class="absolute top-0 right-0 p-4 opacity-10">
            <UIcon name="i-heroicons-heart" class="w-32 h-32 text-pink-500" />
          </div>
          
          <template #header>
            <div class="flex items-center justify-between relative z-10">
              <h2 class="text-xl font-bold flex items-center gap-2">
                <UIcon name="i-heroicons-fire" class="text-pink-500" />
                Match du moment
              </h2>
              <UBadge v-if="currentMatch" :color="currentMatch.isSecondRound ? 'orange' : 'pink'" variant="solid">
                {{ currentMatch.isSecondRound ? 'Second Round' : 'Nouveau' }}
              </UBadge>
            </div>
          </template>

          <div v-if="loading" class="py-12 flex flex-col items-center justify-center">
            <UIcon name="i-heroicons-arrow-path" class="w-10 h-10 animate-spin text-pink-500" />
            <p class="text-gray-500 mt-4 animate-pulse">Recherche de compatibilités...</p>
          </div>

          <div v-else-if="!currentMatch" class="py-12 text-center relative z-10">
            <div class="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <UIcon name="i-heroicons-magnifying-glass" class="w-10 h-10 text-gray-400" />
            </div>
            <h3 class="text-lg font-semibold">Aucun match actif</h3>
            <p class="text-gray-500 mt-2 max-w-sm mx-auto">
              Notre algorithme analyse les profils pour vous trouver la perle rare.
            </p>
             <UButton to="/match" color="pink" class="mt-6" icon="i-heroicons-sparkles">
              Lancer une recherche
            </UButton>
          </div>

          <div v-else class="text-center py-6 relative z-10">
            <div class="flex justify-center items-center gap-8 mb-8">
               <!-- User Avatar -->
               <div class="relative">
                 <div class="w-24 h-24 rounded-full bg-gray-200 overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
                   <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${authStore.user?.profile?.firstName || 'user'}`" alt="You" class="w-full h-full object-cover" />
                 </div>
                 <div class="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-sm">
                   <UIcon name="i-heroicons-user" class="w-4 h-4 text-gray-500" />
                 </div>
               </div>

               <!-- Compatibility Badge -->
               <div class="flex flex-col items-center">
                 <div class="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                   {{ currentMatch.compatibilityScore }}%
                 </div>
                 <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Compatibilité</span>
               </div>

               <!-- Match Avatar (Blurred if needed) -->
               <div class="relative">
                 <div class="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg ring-4 ring-pink-50 dark:ring-pink-900/20">
                   {{ currentMatch.otherUser.firstName?.charAt(0) || '?' }}
                 </div>
                 <div class="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-sm">
                   <UIcon name="i-heroicons-heart" class="w-4 h-4 text-pink-500" />
                 </div>
               </div>
            </div>

            <div v-if="!currentMatch.hasResponded" class="space-y-4">
              <p class="text-lg text-gray-700 dark:text-gray-300">
                Vous avez un match avec <span class="font-semibold text-pink-500">{{ currentMatch.otherUser.firstName }}</span> !
              </p>
              <div class="flex justify-center gap-4">
                <UButton color="gray" variant="ghost" size="lg" @click="respondToMatch('reject')" icon="i-heroicons-x-mark">
                  Passer
                </UButton>
                <UButton color="pink" size="lg" class="px-8 shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-shadow" @click="respondToMatch('accept')" icon="i-heroicons-heart">
                  Accepter le match
                </UButton>
              </div>
            </div>

            <div v-else class="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 max-w-sm mx-auto">
              <div class="flex items-center justify-center gap-3 mb-2">
                <UIcon 
                  :name="currentMatch.response === 'accept' ? 'i-heroicons-check-circle' : 'i-heroicons-x-circle'" 
                  class="w-6 h-6"
                  :class="currentMatch.response === 'accept' ? 'text-green-500' : 'text-red-500'"
                />
                <span class="font-medium">
                  Vous avez {{ currentMatch.response === 'accept' ? 'accepté' : 'refusé' }}
                </span>
              </div>
              <p class="text-sm text-gray-500">En attente de la réponse de votre match...</p>
            </div>
          </div>
        </UCard>
      </div>

      <!-- Right Column: Stats & Tips -->
      <div class="space-y-6">
        <!-- Stats Card -->
        <UCard>
          <template #header>
            <h3 class="font-semibold flex items-center gap-2">
              <UIcon name="i-heroicons-chart-bar" class="text-purple-500" />
              Mes Statistiques
            </h3>
          </template>
          <div class="space-y-6">
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span class="text-gray-500">Popularité du profil</span>
                <span class="font-bold text-purple-600">High</span>
              </div>
              <UProgress :value="85" color="purple" size="sm" />
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                <div class="text-2xl font-bold text-gray-900 dark:text-white">12</div>
                <div class="text-xs text-gray-500 uppercase tracking-wide">Vus</div>
              </div>
              <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                <div class="text-2xl font-bold text-pink-500">3</div>
                <div class="text-xs text-gray-500 uppercase tracking-wide">Matchs</div>
              </div>
            </div>
          </div>
        </UCard>

        <!-- Tips Card -->
        <UCard class="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-none">
          <div class="flex items-start gap-3">
            <UIcon name="i-heroicons-light-bulb" class="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
            <div>
              <h4 class="font-bold text-blue-700 dark:text-blue-300">Conseil du jour</h4>
              <p class="text-sm text-blue-600 dark:text-blue-200 mt-1 leading-relaxed">
                Complétez votre bio avec vos passions. Les profils détaillés ont 40% plus de chances de matcher !
              </p>
              <UButton to="/profile" size="xs" variant="link" color="blue" class="mt-2 p-0">
                Modifier ma bio →
              </UButton>
            </div>
          </div>
        </UCard>
      </div>
    </div>

    <!-- Match Reveal Modal -->
    <UModal v-model="showReveal" :ui="{ width: 'sm:max-w-md' }">
      <div class="relative overflow-hidden">
        <!-- Confetti background effect could go here -->
        <div class="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-600/10 pointer-events-none"></div>
        
        <div class="p-8 text-center relative z-10">
          <div class="w-24 h-24 mx-auto bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <span class="text-5xl">💕</span>
          </div>
          
          <h2 class="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600 mb-2">
            C'est un Match !
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-8">
            Vous et {{ revealData?.partner.firstName }} avez craqué l'un pour l'autre.
          </p>

          <div v-if="revealData" class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-xl mb-8 border border-pink-100 dark:border-pink-900/30 transform rotate-1 hover:rotate-0 transition-transform duration-300">
            <div class="flex items-center justify-center gap-3 mb-2">
               <h3 class="text-xl font-bold">{{ revealData.partner.firstName }}, {{ revealData.partner.age }} ans</h3>
               <UBadge color="pink" variant="subtle" size="xs">{{ revealData.compatibilityScore }}%</UBadge>
            </div>
            <p class="text-sm text-gray-500 mb-4 flex items-center justify-center gap-1">
              <UIcon name="i-heroicons-map-pin" class="w-4 h-4" />
              {{ revealData.partner.city }}
            </p>
            <p class="text-gray-700 dark:text-gray-300 italic text-sm">"{{ revealData.partner.bio }}"</p>
          </div>

          <div class="space-y-3">
            <UButton block size="xl" color="pink" class="font-bold" @click="goToChat">
              <UIcon name="i-heroicons-chat-bubble-left-right" class="mr-2" />
              Envoyer un message
            </UButton>
            <UButton block variant="ghost" color="gray" @click="showReveal = false">
              Plus tard
            </UButton>
          </div>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  middleware: 'auth',
})

useHead({
  title: 'Dashboard - YoyoMatch',
})

const authStore = useAuthStore()
const config = useRuntimeConfig()
const router = useRouter()

interface Match {
  id: string
  compatibilityScore: number
  hasResponded: boolean
  response: 'accept' | 'reject' | null
  isSecondRound: boolean
  otherUser: {
    firstName: string
    city: string | null
    bio: string | null
  }
}

interface RevealData {
  matchId: string
  conversationId: string | null
  partner: {
    firstName: string
    age: number
    city: string
    bio: string | null
    email: string
  }
  compatibilityScore: number
}

const loading = ref(true)
const currentMatch = ref<Match | null>(null)
const showReveal = ref(false)
const revealData = ref<RevealData | null>(null)

function getSubscriptionLabel() {
  if (authStore.user?.subscriptionType === 'one_match') return 'One Match'
  if (authStore.user?.subscriptionType === 'one_night') return 'One Night'
  return 'Actif'
}

onMounted(async () => {
  await authStore.fetchUser()
  await fetchCurrentMatch()
})

async function fetchCurrentMatch() {
  try {
    const response = await $fetch<{ success: boolean; data: Match | null }>(
      `${config.public.apiBase}/match/current`,
      { credentials: 'include' }
    )
    if (response.success) {
      currentMatch.value = response.data
    }
  } catch (error) {
    console.error('Failed to fetch match:', error)
  } finally {
    loading.value = false
  }
}

async function respondToMatch(response: 'accept' | 'reject') {
  if (!currentMatch.value) return

  try {
    const result = await $fetch<{
      success: boolean
      data: { status: string; reveal?: RevealData; conversationId?: string }
    }>(`${config.public.apiBase}/match/respond`, {
      method: 'POST',
      body: {
        matchId: currentMatch.value.id,
        response,
      },
      credentials: 'include',
    })

    if (result.success) {
      if (result.data.status === 'matched' && result.data.reveal) {
        revealData.value = {
            ...result.data.reveal,
            conversationId: result.data.conversationId || null
        }
        showReveal.value = true
      }
      await fetchCurrentMatch()
    }
  } catch (error) {
    console.error('Failed to respond:', error)
  }
}

function goToChat() {
  showReveal.value = false
  if (revealData.value?.conversationId) {
    navigateTo(`/chat/${revealData.value.conversationId}`)
  } else {
    navigateTo('/chat')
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
