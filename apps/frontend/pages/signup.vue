<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <span class="text-5xl">💕</span>
        <h1 class="text-3xl font-bold mt-4">Créer un compte</h1>
        <p class="text-gray-600 mt-2">Rejoignez YoyoMatch et trouvez l'amour</p>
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

          <UFormGroup label="Confirmer le mot de passe" name="confirmPassword">
            <UInput 
              v-model="form.confirmPassword" 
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

          <UAlert 
            v-if="success" 
            color="green" 
            variant="soft"
            title="Compte créé !"
            :description="success"
          />

          <UButton 
            type="submit" 
            color="pink" 
            block 
            size="lg"
            :loading="loading"
          >
            S'inscrire
          </UButton>
        </UForm>

        <div class="mt-6 text-center text-sm text-gray-600">
          Déjà un compte ?
          <NuxtLink to="/login" class="text-pink-600 hover:text-pink-700 font-medium">
            Se connecter
          </NuxtLink>
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

useHead({
  title: 'Inscription - YoyoMatch',
})

const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
  confirmPassword: '',
})

const loading = ref(false)
const error = ref('')
const success = ref('')

const validate = (state: typeof form) => {
  const errors = []
  if (!state.email) errors.push({ path: 'email', message: 'Email requis' })
  if (!state.password) errors.push({ path: 'password', message: 'Mot de passe requis' })
  if (state.password.length < 8) errors.push({ path: 'password', message: 'Minimum 8 caractères' })
  if (state.password !== state.confirmPassword) {
    errors.push({ path: 'confirmPassword', message: 'Les mots de passe ne correspondent pas' })
  }
  return errors
}

async function onSubmit() {
  loading.value = true
  error.value = ''
  success.value = ''

  const result = await authStore.signup(form.email, form.password, form.confirmPassword)

  if (result.success) {
    success.value = result.message || 'Bienvenue !'
    // Redirect to dashboard/onboarding
    setTimeout(() => {
        navigateTo('/dashboard')
    }, 1000)
  } else {
    error.value = result.error || 'Erreur lors de l\'inscription'
  }

  loading.value = false
}
</script>
