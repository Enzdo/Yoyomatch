<template>
  <div class="min-h-[80vh] py-12 px-4">
    <div class="max-w-2xl mx-auto">
      <div class="text-center mb-8">
        <span class="text-5xl">💕</span>
        <h1 class="text-3xl font-bold mt-4">Votre Match</h1>
        <p class="text-gray-600 mt-2">Découvrez votre compatibilité</p>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-pink-500" />
        <p class="mt-4 text-gray-600">Recherche de votre match...</p>
      </div>

      <!-- No match available -->
      <div v-else-if="!currentMatch" class="text-center py-12">
        <UCard>
          <div class="py-8">
            <span class="text-6xl">🔍</span>
            <h2 class="text-xl font-semibold mt-4">Aucun match disponible</h2>
            <p class="text-gray-600 mt-2">
              Nous recherchons la personne idéale pour vous.<br>
              Revenez plus tard ou complétez votre profil pour améliorer vos chances !
            </p>
            <UButton color="pink" class="mt-6" @click="findMatch">
              Rechercher un match
            </UButton>
          </div>
        </UCard>
      </div>

      <!-- Match found -->
      <div v-else>
        <UCard>
          <!-- Match info -->
          <div class="text-center py-6">
            <div class="w-24 h-24 mx-auto bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
              <span class="text-4xl">{{ currentMatch.otherUser.firstName?.charAt(0) || '?' }}</span>
            </div>
            <h2 class="text-2xl font-bold mt-4">{{ currentMatch.otherUser.firstName }}</h2>
            <p v-if="currentMatch.otherUser.city" class="text-gray-600">
              📍 {{ currentMatch.otherUser.city }}
            </p>
            
            <!-- Compatibility score -->
            <div class="mt-6">
              <div class="text-5xl font-bold text-pink-500">
                {{ currentMatch.compatibilityScore }}%
              </div>
              <p class="text-gray-600">de compatibilité</p>
            </div>

            <!-- Bio -->
            <p v-if="currentMatch.otherUser.bio" class="mt-6 text-gray-700 italic">
              "{{ currentMatch.otherUser.bio }}"
            </p>

            <!-- Second round badge -->
            <UBadge v-if="currentMatch.isSecondRound" color="orange" class="mt-4">
              Second tour
            </UBadge>
          </div>

          <!-- Actions -->
          <div v-if="!currentMatch.hasResponded" class="flex gap-4 mt-6">
            <UButton 
              color="gray" 
              size="lg" 
              class="flex-1"
              :loading="responding"
              @click="respond('reject')"
            >
              <UIcon name="i-heroicons-x-mark" class="w-5 h-5 mr-2" />
              Refuser
            </UButton>
            <UButton 
              color="pink" 
              size="lg" 
              class="flex-1"
              :loading="responding"
              @click="respond('accept')"
            >
              <UIcon name="i-heroicons-heart" class="w-5 h-5 mr-2" />
              Accepter
            </UButton>
          </div>

          <!-- Waiting for other user -->
          <div v-else-if="currentMatch.status !== 'matched'" class="text-center py-6">
            <UIcon name="i-heroicons-clock" class="w-12 h-12 text-gray-400 mx-auto" />
            <p class="mt-4 text-gray-600">
              Vous avez {{ currentMatch.response === 'accept' ? 'accepté' : 'refusé' }} ce match.<br>
              En attente de la réponse de l'autre personne...
            </p>
          </div>
        </UCard>

        <!-- Match success modal -->
        <UModal v-model="showMatchModal">
          <UCard>
            <div class="text-center py-8">
              <span class="text-6xl">🎉</span>
              <h2 class="text-2xl font-bold mt-4 text-pink-500">C'est un Match !</h2>
              <p class="text-gray-600 mt-2">
                Vous et {{ matchedPartner?.firstName }} avez tous les deux accepté !
              </p>
              <p class="mt-4 text-gray-700">
                Vous pouvez maintenant discuter ensemble.
              </p>
              <UButton color="pink" size="lg" class="mt-6" @click="goToChat">
                <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5 mr-2" />
                Commencer à discuter
              </UButton>
            </div>
          </UCard>
        </UModal>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

useHead({
  title: 'Match - YoyoMatch',
})

const config = useRuntimeConfig()

const loading = ref(true)
const responding = ref(false)
const currentMatch = ref<any>(null)
const showMatchModal = ref(false)
const matchedPartner = ref<any>(null)
const conversationId = ref<string | null>(null)

async function fetchCurrentMatch() {
  loading.value = true
  try {
    const response = await $fetch<any>(`${config.public.apiBase}/match/current`, {
      credentials: 'include',
    })
    currentMatch.value = response.data
  } catch (error) {
    console.error('Error fetching match:', error)
  } finally {
    loading.value = false
  }
}

async function findMatch() {
  loading.value = true
  try {
    const response = await $fetch<any>(`${config.public.apiBase}/match/find`, {
      method: 'POST',
      credentials: 'include',
    })
    if (response.data?.match) {
      await fetchCurrentMatch()
    }
  } catch (error: any) {
    console.error('Error finding match:', error)
  } finally {
    loading.value = false
  }
}

async function respond(response: 'accept' | 'reject') {
  if (!currentMatch.value) return
  
  responding.value = true
  try {
    const result = await $fetch<any>(`${config.public.apiBase}/match/respond`, {
      method: 'POST',
      credentials: 'include',
      body: {
        matchId: currentMatch.value.id,
        response,
      },
    })

    if (result.data?.status === 'matched') {
      matchedPartner.value = result.data.reveal?.partner
      conversationId.value = result.data.conversationId
      showMatchModal.value = true
    } else {
      await fetchCurrentMatch()
    }
  } catch (error) {
    console.error('Error responding to match:', error)
  } finally {
    responding.value = false
  }
}

function goToChat() {
  showMatchModal.value = false
  if (conversationId.value) {
    navigateTo(`/chat/${conversationId.value}`)
  } else {
    navigateTo('/chat')
  }
}

onMounted(() => {
  fetchCurrentMatch()
})
</script>
