<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <span class="text-5xl">💕</span>
        <h1 class="text-3xl font-bold mt-4">Connexion</h1>
        <p class="text-gray-600 mt-2">Retrouvez votre compte YoyoMatch</p>
      </div>

      <UCard>
        <UForm :state="form" :validate="validate" @submit="onSubmit" class="space-y-4">
          <UFormGroup label="Email" name="email">
            <UInput 
              v-model="form.email" 
              type="email" 
              placeholder="votre@email.com"
              size="lg"
            />
          </UFormGroup>

          <UFormGroup label="Mot de passe" name="password">
            <UInput 
              v-model="form.password" 
              type="password" 
              placeholder="••••••••"
              size="lg"
            />
          </UFormGroup>

          <UAlert 
            v-if="error" 
            color="red" 
            variant="soft"
            :title="error"
          />

          <UButton 
            type="submit" 
            color="pink" 
            block 
            size="lg"
            :loading="loading"
          >
            Se connecter
          </UButton>
        </UForm>

        <div class="mt-6 text-center text-sm text-gray-600">
          Pas encore de compte ?
          <NuxtLink to="/signup" class="text-pink-600 hover:text-pink-700 font-medium">
            S'inscrire
          </NuxtLink>
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

useHead({
  title: 'Connexion - YoyoMatch',
})

const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
})

const loading = ref(false)
const error = ref('')

const validate = (state: typeof form) => {
  const errors = []
  if (!state.email) errors.push({ path: 'email', message: 'Email requis' })
  if (!state.password) errors.push({ path: 'password', message: 'Mot de passe requis' })
  return errors
}

async function onSubmit() {
  loading.value = true
  error.value = ''

  const result = await authStore.login(form.email, form.password)

  if (result.success) {
    navigateTo('/dashboard')
  } else {
    error.value = result.error || 'Erreur de connexion'
  }

  loading.value = false
}
</script>
