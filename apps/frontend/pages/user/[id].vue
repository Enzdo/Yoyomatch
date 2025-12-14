<template>
  <div class="min-h-[80vh] py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Back button -->
      <UButton 
        color="gray" 
        variant="ghost" 
        icon="i-heroicons-arrow-left" 
        class="mb-6"
        @click="$router.back()"
      >
        Retour
      </UButton>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-pink-500" />
      </div>

      <!-- Error -->
      <div v-else-if="error" class="text-center py-12">
        <UCard>
          <div class="py-8">
            <span class="text-6xl">🔒</span>
            <h2 class="text-xl font-semibold mt-4">Profil non accessible</h2>
            <p class="text-gray-600 mt-2">{{ error }}</p>
            <UButton color="pink" class="mt-6" to="/chat">
              Retour aux messages
            </UButton>
          </div>
        </UCard>
      </div>

      <!-- Profile -->
      <div v-else-if="profile">
        <UCard>
          <!-- Header with avatar -->
          <div class="text-center pb-6 border-b">
            <div class="w-32 h-32 mx-auto bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
              <span class="text-5xl text-white font-bold">
                {{ profile.firstName?.charAt(0) || '?' }}
              </span>
            </div>
            <h1 class="text-3xl font-bold mt-4">{{ profile.firstName }}</h1>
            <p v-if="profile.age" class="text-gray-600 text-lg">{{ profile.age }} ans</p>
            
            <!-- Compatibility badge -->
            <div v-if="compatibilityScore" class="mt-4">
              <UBadge color="pink" size="lg" class="text-lg px-4 py-2">
                💕 {{ compatibilityScore }}% de compatibilité
              </UBadge>
            </div>
          </div>

          <!-- Info sections -->
          <div class="py-6 space-y-6">
            <!-- Location -->
            <div v-if="profile.city" class="flex items-start gap-4">
              <div class="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                <UIcon name="i-heroicons-map-pin" class="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Localisation</h3>
                <p class="text-gray-600">{{ profile.city }}<span v-if="profile.country">, {{ profile.country }}</span></p>
              </div>
            </div>

            <!-- Looking for -->
            <div v-if="profile.lookingFor" class="flex items-start gap-4">
              <div class="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                <UIcon name="i-heroicons-heart" class="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Recherche</h3>
                <p class="text-gray-600">{{ lookingForLabel }}</p>
              </div>
            </div>

            <!-- Bio -->
            <div v-if="profile.bio" class="flex items-start gap-4">
              <div class="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                <UIcon name="i-heroicons-chat-bubble-bottom-center-text" class="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">À propos</h3>
                <p class="text-gray-600 whitespace-pre-wrap">{{ profile.bio }}</p>
              </div>
            </div>

            <!-- Gallery -->
            <div v-if="profile.photos && profile.photos.length > 0">
              <h3 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <UIcon name="i-heroicons-photo" class="text-orange-500" />
                Galerie
              </h3>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div v-for="(photo, index) in profile.photos" :key="index" class="aspect-square rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity" @click="openGallery(index)">
                  <img :src="photo" class="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div v-if="hasSocialLinks" class="pt-4 border-t">
              <h3 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <UIcon name="i-heroicons-link" class="text-green-500" />
                Réseaux Sociaux
              </h3>
              <div class="flex flex-wrap gap-3">
                <a v-if="profile.socialLinks?.instagram" :href="`https://instagram.com/${profile.socialLinks.instagram.replace('@', '')}`" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full hover:bg-pink-100 transition-colors">
                  <UIcon name="i-simple-icons-instagram" />
                  {{ profile.socialLinks.instagram }}
                </a>
                <a v-if="profile.socialLinks?.twitter" :href="`https://twitter.com/${profile.socialLinks.twitter.replace('@', '')}`" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-500 rounded-full hover:bg-blue-100 transition-colors">
                  <UIcon name="i-simple-icons-twitter" />
                  {{ profile.socialLinks.twitter }}
                </a>
                <a v-if="profile.socialLinks?.tiktok" :href="`https://tiktok.com/@${profile.socialLinks.tiktok.replace('@', '')}`" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-gray-100 text-black rounded-full hover:bg-gray-200 transition-colors">
                  <UIcon name="i-simple-icons-tiktok" />
                  {{ profile.socialLinks.tiktok }}
                </a>
                <a v-if="profile.socialLinks?.snapchat" :href="`https://snapchat.com/add/${profile.socialLinks.snapchat}`" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-600 rounded-full hover:bg-yellow-100 transition-colors">
                  <UIcon name="i-simple-icons-snapchat" />
                  {{ profile.socialLinks.snapchat }}
                </a>
                <a v-if="profile.socialLinks?.linkedin" :href="profile.socialLinks.linkedin" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors">
                  <UIcon name="i-simple-icons-linkedin" />
                  LinkedIn
                </a>
                <a v-if="profile.socialLinks?.website" :href="profile.socialLinks.website" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-full hover:bg-gray-100 transition-colors">
                  <UIcon name="i-heroicons-globe-alt" />
                  Site Web
                </a>
              </div>
            </div>

            <!-- Email (revealed after match) -->
            <div v-if="profile.email" class="flex items-start gap-4">
              <div class="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                <UIcon name="i-heroicons-envelope" class="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Email</h3>
                <a :href="`mailto:${profile.email}`" class="text-pink-500 hover:underline">
                  {{ profile.email }}
                </a>
              </div>
            </div>
          </div>

          <!-- Action buttons -->
          <div class="pt-6 border-t flex gap-4">
            <UButton 
              v-if="conversationId"
              color="pink" 
              size="lg" 
              class="flex-1"
              :to="`/chat/${conversationId}`"
            >
              <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5 mr-2" />
              Envoyer un message
            </UButton>
          </div>
        </UCard>
      </div>
    </div>

    <!-- Gallery Lightbox -->
    <UModal v-model="isLightboxOpen" :ui="{ width: 'sm:max-w-4xl' }">
      <div class="relative bg-black flex items-center justify-center p-1 rounded-lg overflow-hidden">
        <button 
          @click="isLightboxOpen = false" 
          class="absolute top-4 right-4 text-white z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
        >
          <UIcon name="i-heroicons-x-mark" class="w-6 h-6" />
        </button>
        <img 
          v-if="selectedPhoto" 
          :src="selectedPhoto" 
          class="max-h-[85vh] w-auto max-w-full object-contain" 
          alt="Gallery photo" 
        />
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const route = useRoute()
const config = useRuntimeConfig()

const userId = computed(() => route.params.id as string)

const loading = ref(true)
const error = ref<string | null>(null)
const profile = ref<any>(null)
const compatibilityScore = ref<number | null>(null)
const conversationId = ref<string | null>(null)
const isLightboxOpen = ref(false)
const selectedPhoto = ref<string | null>(null)

const lookingForLabel = computed(() => {
  const labels: Record<string, string> = {
    love: 'Une relation sérieuse',
    casual: 'Des rencontres sans prise de tête',
    both: 'Ouvert(e) à tout',
  }
  return labels[profile.value?.lookingFor] || profile.value?.lookingFor
})

const hasSocialLinks = computed(() => {
  if (!profile.value?.socialLinks) return false
  return Object.values(profile.value.socialLinks).some(link => !!link)
})

function openGallery(index: number) {
  if (profile.value?.photos?.[index]) {
    selectedPhoto.value = profile.value.photos[index]
    isLightboxOpen.value = true
  }
}

async function fetchProfile() {
  loading.value = true
  error.value = null
  
  try {
    const response = await $fetch<any>(`${config.public.apiBase}/profile/${userId.value}`, {
      credentials: 'include',
    })
    
    if (response.success) {
      profile.value = response.data.profile
      compatibilityScore.value = response.data.compatibilityScore
      conversationId.value = response.data.conversationId
    }
  } catch (err: any) {
    console.error('Error fetching profile:', err)
    error.value = err.data?.error?.message || 'Vous devez avoir matché avec cette personne pour voir son profil.'
  } finally {
    loading.value = false
  }
}

// Also update the chat link
const chatLink = computed(() => conversationId.value ? `/chat/${conversationId.value}` : '/chat')

useHead({
  title: computed(() => profile.value ? `${profile.value.firstName} - YoyoMatch` : 'Profil - YoyoMatch'),
})

onMounted(() => {
  fetchProfile()
})
</script>
