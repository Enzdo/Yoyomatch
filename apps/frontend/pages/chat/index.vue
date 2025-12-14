<template>
  <div class="min-h-[80vh] py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <div class="mb-6">
        <h1 class="text-2xl font-bold">Messages</h1>
        <p class="text-gray-600">Vos conversations avec vos matchs</p>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-pink-500" />
      </div>

      <!-- No conversations -->
      <div v-else-if="conversations.length === 0" class="text-center py-12">
        <UCard>
          <div class="py-8">
            <span class="text-6xl">💬</span>
            <h2 class="text-xl font-semibold mt-4">Aucune conversation</h2>
            <p class="text-gray-600 mt-2">
              Vous n'avez pas encore de match mutuel.<br>
              Trouvez votre match pour commencer à discuter !
            </p>
            <UButton color="pink" class="mt-6" to="/match">
              Trouver un match
            </UButton>
          </div>
        </UCard>
      </div>

      <!-- Conversations list -->
      <div v-else class="space-y-3">
        <NuxtLink 
          v-for="conv in conversations" 
          :key="conv.id"
          :to="`/chat/${conv.id}`"
          class="block"
        >
          <UCard 
            class="hover:bg-gray-50 transition-colors cursor-pointer"
            :class="{ 'border-l-4 border-pink-500': conv.lastMessage && !conv.lastMessage.isRead && conv.lastMessage.senderId !== userId }"
          >
            <div class="flex items-center gap-4">
              <!-- Avatar -->
              <div class="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-xl text-white font-bold">
                  {{ conv.otherUser.firstName?.charAt(0) || '?' }}
                </span>
              </div>

              <!-- Content -->
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between">
                  <h3 class="font-semibold truncate">{{ conv.otherUser.firstName }}</h3>
                  <span v-if="conv.lastMessage" class="text-xs text-gray-500">
                    {{ formatTime(conv.lastMessage.createdAt) }}
                  </span>
                </div>
                <p v-if="conv.lastMessage" class="text-sm text-gray-600 truncate mt-1">
                  <span v-if="conv.lastMessage.senderId === userId" class="text-gray-400">Vous: </span>
                  {{ conv.lastMessage.content }}
                </p>
                <p v-else class="text-sm text-gray-400 italic mt-1">
                  Commencez la conversation !
                </p>
              </div>

              <!-- Unread indicator -->
              <div v-if="conv.lastMessage && !conv.lastMessage.isRead && conv.lastMessage.senderId !== userId" class="w-3 h-3 bg-pink-500 rounded-full flex-shrink-0"></div>
            </div>
          </UCard>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  middleware: 'auth',
})

useHead({
  title: 'Messages - YoyoMatch',
})

const config = useRuntimeConfig()
const authStore = useAuthStore()

const loading = ref(true)
const conversations = ref<any[]>([])
const userId = computed(() => authStore.user?.id)

async function fetchConversations() {
  loading.value = true
  try {
    const response = await $fetch<any>(`${config.public.apiBase}/chat/conversations`, {
      credentials: 'include',
    })
    conversations.value = response.data || []
  } catch (error) {
    console.error('Error fetching conversations:', error)
  } finally {
    loading.value = false
  }
}

function formatTime(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  if (diff < 60000) return 'À l\'instant'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}min`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}j`
  
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

onMounted(() => {
  fetchConversations()
})
</script>
