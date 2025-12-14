<template>
  <div class="max-w-3xl mx-auto py-12 px-4">
    <div class="text-center mb-12">
      <span class="text-5xl">🎯</span>
      <h1 class="text-3xl font-bold mt-4">Quiz de personnalité</h1>
      <p class="text-gray-600 mt-2">
        Répondez à ces questions pour que nous puissions trouver votre match idéal
      </p>
    </div>

    <!-- Progress -->
    <div class="mb-8">
      <div class="flex justify-between text-sm text-gray-600 mb-2">
        <span>Question {{ currentIndex + 1 }} / {{ questions.length }}</span>
        <span>{{ Math.round(progress) }}%</span>
      </div>
      <UProgress :value="progress" color="pink" />
    </div>

    <!-- Question -->
    <UCard v-if="currentQuestion" class="mb-8">
      <h2 class="text-xl font-semibold mb-6">{{ currentQuestion.question }}</h2>

      <div class="space-y-3">
        <button
          v-for="option in currentQuestion.options"
          :key="option.id"
          @click="selectOption(option.id)"
          class="w-full p-4 text-left rounded-lg border-2 transition-all"
          :class="[
            answers[currentQuestion.id] === option.id
              ? 'border-pink-500 bg-pink-50'
              : 'border-gray-200 hover:border-pink-300'
          ]"
        >
          {{ option.text }}
        </button>
      </div>
    </UCard>

    <!-- Navigation -->
    <div class="flex justify-between">
      <UButton
        v-if="currentIndex > 0"
        variant="outline"
        color="gray"
        @click="previousQuestion"
      >
        Précédent
      </UButton>
      <div v-else></div>

      <UButton
        v-if="currentIndex < questions.length - 1"
        color="pink"
        :disabled="!answers[currentQuestion?.id]"
        @click="nextQuestion"
      >
        Suivant
      </UButton>

      <UButton
        v-else
        color="pink"
        :disabled="!isComplete"
        :loading="submitting"
        @click="submitQuiz"
      >
        Terminer le quiz
      </UButton>
    </div>

    <!-- Success Modal -->
    <UModal v-model="showSuccess">
      <UCard>
        <div class="text-center py-8">
          <span class="text-6xl">🎉</span>
          <h2 class="text-2xl font-bold mt-4">Quiz terminé !</h2>
          <p class="text-gray-600 mt-2">
            Votre profil est maintenant complet. Vous recevrez votre premier match bientôt !
          </p>
          <NuxtLink to="/dashboard" class="inline-block mt-6">
            <UButton color="pink" size="lg">Aller au dashboard</UButton>
          </NuxtLink>
        </div>
      </UCard>
    </UModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

useHead({
  title: 'Quiz - YoyoMatch',
})

const config = useRuntimeConfig()

interface QuizOption {
  id: string
  text: string
  value: number
}

interface QuizQuestion {
  id: string
  category: string
  question: string
  options: QuizOption[]
  weight: number
}

const questions = ref<QuizQuestion[]>([])
const currentIndex = ref(0)
const answers = reactive<Record<string, string>>({})
const submitting = ref(false)
const showSuccess = ref(false)

const currentQuestion = computed(() => questions.value[currentIndex.value])
const progress = computed(() => ((currentIndex.value + 1) / questions.value.length) * 100)
const isComplete = computed(() => {
  return questions.value.every((q) => answers[q.id])
})

onMounted(async () => {
  try {
    const response = await $fetch<{ success: boolean; data: QuizQuestion[] }>(
      `${config.public.apiBase}/quiz/questions`,
      { credentials: 'include' }
    )
    if (response.success) {
      questions.value = response.data
    }
  } catch (error) {
    console.error('Failed to load questions:', error)
  }
})

function selectOption(optionId: string) {
  if (currentQuestion.value) {
    answers[currentQuestion.value.id] = optionId
  }
}

function nextQuestion() {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
  }
}

function previousQuestion() {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

async function submitQuiz() {
  submitting.value = true

  try {
    const formattedAnswers = Object.entries(answers).map(([questionId, optionId]) => ({
      questionId,
      optionId,
    }))

    const response = await $fetch<{ success: boolean }>(`${config.public.apiBase}/quiz/submit`, {
      method: 'POST',
      body: { answers: formattedAnswers },
      credentials: 'include',
    })

    if (response.success) {
      showSuccess.value = true
    }
  } catch (error) {
    console.error('Failed to submit quiz:', error)
  } finally {
    submitting.value = false
  }
}
</script>
