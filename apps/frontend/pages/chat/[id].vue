<template>
  <div class="h-[calc(100vh-64px)] flex flex-col bg-white dark:bg-gray-900">
    <!-- Header -->
    <div class="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b dark:border-gray-800 px-4 py-3 flex items-center gap-4 sticky top-0 z-20">
      <UButton 
        color="gray" 
        variant="ghost" 
        icon="i-heroicons-arrow-left" 
        to="/chat"
        class="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
      />
      <NuxtLink 
        v-if="conversation" 
        :to="`/user/${conversation.otherUser.id}`"
        class="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl px-3 py-2 -mx-2 transition-all group"
      >
        <div class="relative">
          <div class="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center shadow-md group-hover:shadow-pink-500/30 transition-shadow">
            <span class="text-white font-bold text-lg">
              {{ conversation.otherUser.firstName?.charAt(0) || '?' }}
            </span>
          </div>
          <div class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
        </div>
        <div>
          <h2 class="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            {{ conversation.otherUser.firstName }}
            <UIcon name="i-heroicons-chevron-right" class="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </h2>
          <p class="text-xs text-green-500 font-medium">En ligne</p>
        </div>
      </NuxtLink>
      
      <div class="flex-1"></div>
      
      <UButton
        color="gray"
        variant="ghost"
        icon="i-heroicons-ellipsis-vertical"
        class="rounded-full"
      />
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex-1 flex flex-col items-center justify-center">
      <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-pink-500 mb-2" />
      <p class="text-gray-500 animate-pulse">Chargement de la conversation...</p>
    </div>

    <!-- Messages -->
    <div v-else ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50 dark:bg-gray-900 scroll-smooth">
      <!-- Empty state -->
      <div v-if="messages.length === 0" class="text-center py-20 animate-fade-in">
        <div class="w-24 h-24 mx-auto bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/20 dark:to-purple-900/20 rounded-full flex items-center justify-center mb-6">
          <span class="text-5xl">👋</span>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">C'est un début !</h3>
        <p class="text-gray-600 dark:text-gray-400 max-w-xs mx-auto">
          Envoyez un message sympa à {{ conversation?.otherUser.firstName }} pour briser la glace.
        </p>
      </div>

      <!-- Messages list -->
      <div class="space-y-1">
        <template v-for="(msg, index) in messages" :key="msg.id">
          <!-- Date separator if needed -->
          <div v-if="showDateSeparator(index)" class="text-center my-6">
             <span class="text-xs font-medium text-gray-400 bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded-full">
               {{ formatDate(msg.createdAt) }}
             </span>
          </div>

          <div 
            class="flex group items-end gap-2"
            :class="msg.senderId === userId ? 'justify-end' : 'justify-start'"
          >
            <!-- Avatar for received messages -->
            <div v-if="msg.senderId !== userId" class="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold mb-1 opacity-0" :class="{ 'opacity-100': isLastOfGroup(index) }">
              {{ conversation.otherUser.firstName?.charAt(0) || '?' }}
            </div>

            <div 
              class="max-w-[75%] px-4 py-2.5 relative transition-all duration-200 hover:shadow-md"
              :class="[
                msg.senderId === userId 
                  ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-2xl rounded-br-none' 
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 dark:border-gray-700',
                !isLastOfGroup(index) && msg.senderId === userId ? 'rounded-br-2xl mb-1' : '',
                !isLastOfGroup(index) && msg.senderId !== userId ? 'rounded-bl-2xl mb-1' : ''
              ]"
            >
              <p class="whitespace-pre-wrap break-words leading-relaxed text-[15px]">{{ msg.content }}</p>
              
              <div 
                class="text-[10px] mt-1 flex items-center justify-end gap-1 opacity-70"
                :class="msg.senderId === userId ? 'text-pink-100' : 'text-gray-400'"
              >
                {{ formatTime(msg.createdAt) }}
                <span v-if="msg.senderId === userId">
                  <UIcon v-if="msg.isRead" name="i-heroicons-check-circle" class="w-3 h-3" />
                  <UIcon v-else name="i-heroicons-check" class="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Input -->
    <div class="bg-white dark:bg-gray-900 border-t dark:border-gray-800 p-4 sticky bottom-0 z-20">
      <form @submit.prevent="sendMessage" class="flex items-end gap-3 max-w-4xl mx-auto">
        <UButton
          color="gray"
          variant="ghost"
          icon="i-heroicons-face-smile"
          class="mb-1 text-gray-400 hover:text-pink-500"
        />
        
        <div class="flex-1 relative">
           <UTextarea 
            v-model="newMessage"
            placeholder="Écrivez votre message..."
            :rows="1"
            autoresize
            :maxrows="5"
            class="w-full"
            :ui="{ 
              rounded: 'rounded-2xl',
              color: { gray: { outline: 'bg-gray-100 dark:bg-gray-800 border-none focus:ring-2 focus:ring-pink-500' } }
            }"
            @keydown.enter.prevent="handleEnter"
            :disabled="sending"
          />
        </div>

        <UButton 
          type="submit"
          color="pink"
          class="rounded-full w-10 h-10 flex items-center justify-center mb-1 shadow-lg shadow-pink-500/30 transition-transform active:scale-95"
          :loading="sending"
          :disabled="!newMessage.trim()"
        >
          <UIcon name="i-heroicons-paper-airplane" class="w-5 h-5 translate-x-0.5 -translate-y-0.5" />
        </UButton>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  middleware: 'auth',
  layout: 'default',
  pageTransition: false 
})

const route = useRoute()
const config = useRuntimeConfig()
const authStore = useAuthStore()

const conversationId = computed(() => route.params.id as string)
const userId = computed(() => authStore.user?.id)

const loading = ref(true)
const sending = ref(false)
const submittingIcebreaker = ref(false)
const icebreakerAnswer = ref('')
const conversation = ref<any>(null)
const messages = ref<any[]>([])
const newMessage = ref('')
const messagesContainer = ref<HTMLElement | null>(null)

let pollInterval: ReturnType<typeof setInterval> | null = null
let shouldScroll = true

async function fetchMessages(isPolling = false) {
  try {
    const response = await $fetch<any>(`${config.public.apiBase}/chat/${conversationId.value}`, {
      credentials: 'include',
    })
    
    // Only update if data changed to avoid jitters
    // Check if icebreaker status changed
    const newConv = response.data?.conversation
    const newMessages = response.data?.messages || []
    
    const icebreakerChanged = JSON.stringify(conversation.value?.icebreaker) !== JSON.stringify(newConv?.icebreaker)
    const messagesChanged = JSON.stringify(newMessages) !== JSON.stringify(messages.value)

    if (icebreakerChanged || messagesChanged || !conversation.value) {
        conversation.value = newConv
        messages.value = newMessages
        
        if ((shouldScroll || !isPolling) && !icebreakerChanged) {
            await nextTick()
            scrollToBottom()
        }
    }
  } catch (error) {
    console.error('Error fetching messages:', error)
  } finally {
    loading.value = false
  }
}

async function submitIcebreaker() {
    if (!icebreakerAnswer.value.trim()) return
    
    submittingIcebreaker.value = true
    try {
        const response = await $fetch<any>(`${config.public.apiBase}/chat/${conversationId.value}/answer-icebreaker`, {
            method: 'POST',
            body: { answer: icebreakerAnswer.value },
            credentials: 'include'
        })
        
        if (response.success && response.data) {
            if (conversation.value && conversation.value.icebreaker) {
                conversation.value.icebreaker.myAnswer = response.data.myAnswer
                conversation.value.icebreaker.completed = response.data.completed
                if (response.data.otherAnswer) {
                    conversation.value.icebreaker.otherAnswer = response.data.otherAnswer
                }
            }
            icebreakerAnswer.value = ''
        }
    } catch (e) {
        console.error('Failed to submit icebreaker', e)
    } finally {
        submittingIcebreaker.value = false
    }
}

async function sendMessage() {
  if (!newMessage.value.trim() || sending.value) return
  
  const content = newMessage.value.trim()
  newMessage.value = ''
  sending.value = true
  shouldScroll = true

  // Optimistic update
  const tempMessage = {
    id: 'temp-' + Date.now(),
    content,
    senderId: userId.value,
    isRead: false,
    createdAt: new Date().toISOString(),
  }
  messages.value.push(tempMessage)
  await nextTick()
  scrollToBottom()

  try {
    const response = await $fetch<any>(`${config.public.apiBase}/chat/${conversationId.value}/send`, {
      method: 'POST',
      credentials: 'include',
      body: { content },
    })

    // Replace temp message with real one
    const index = messages.value.findIndex(m => m.id === tempMessage.id)
    if (index !== -1) {
      messages.value[index] = response.data
    }
  } catch (error) {
    console.error('Error sending message:', error)
    // Remove temp message on error
    messages.value = messages.value.filter(m => m.id !== tempMessage.id)
    newMessage.value = content
  } finally {
    sending.value = false
  }
}

function handleEnter(e: KeyboardEvent) {
    if (!e.shiftKey) {
        sendMessage()
    }
}

function scrollToBottom() {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

function formatTime(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

function formatDate(dateStr: string) {
    const date = new Date(dateStr)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
        return "Aujourd'hui"
    } else if (date.toDateString() === yesterday.toDateString()) {
        return "Hier"
    }
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
}

function showDateSeparator(index: number) {
    if (index === 0) return true
    const prevDate = new Date(messages.value[index - 1].createdAt)
    const currDate = new Date(messages.value[index].createdAt)
    return prevDate.toDateString() !== currDate.toDateString()
}

function isLastOfGroup(index: number) {
    if (index === messages.value.length - 1) return true
    return messages.value[index].senderId !== messages.value[index + 1].senderId
}

useHead({
  title: computed(() => conversation.value ? `Chat avec ${conversation.value.otherUser.firstName} - YoyoMatch` : 'Chat - YoyoMatch'),
})

onMounted(() => {
  fetchMessages()
  // Poll for new messages every 3 seconds
  pollInterval = setInterval(() => fetchMessages(true), 3000)
})

onUnmounted(() => {
  if (pollInterval) {
    clearInterval(pollInterval)
  }
})
</script>
