<template>
  <div class="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">
        Mon Profil
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Complétez votre profil pour que notre algorithme trouve votre âme sœur.
      </p>
    </div>

    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Left Column: Photo & Main Info -->
      <div class="lg:col-span-1 space-y-6">
        <UCard class="text-center">
          <div class="relative inline-block group">
            <div class="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-pink-100 dark:border-pink-900/30 bg-gray-100 dark:bg-gray-800 mb-4 relative">
               <img 
                v-if="photoPreview || form.photoUrl" 
                :src="(photoPreview || form.photoUrl) ?? undefined" 
                class="w-full h-full object-cover"
                alt="Profile"
              />
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <UIcon name="i-heroicons-user" class="w-16 h-16" />
              </div>
              
              <!-- Upload Overlay -->
              <label class="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <UIcon name="i-heroicons-camera" class="w-8 h-8 text-white" />
                <input ref="fileInput" type="file" class="hidden" accept="image/*" @change="handlePhotoUpload" />
              </label>
            </div>
            <UButton 
              size="xs" 
              color="gray" 
              variant="ghost" 
              class="absolute bottom-2 right-1/2 translate-x-12 rounded-full bg-white dark:bg-gray-800 shadow-md border dark:border-gray-700"
              icon="i-heroicons-pencil"
              @click="triggerFileInput"
            />
          </div>

          <h2 class="text-xl font-bold">{{ form.firstName || 'Anonyme' }}</h2>
          <p class="text-sm text-gray-500">{{ getAge(form.birthDate) }} ans • {{ form.city || 'Non renseigné' }}</p>

          <div class="mt-6 flex justify-center gap-2">
            <UBadge color="pink" variant="subtle">{{ getGenderLabel(form.gender) }}</UBadge>
            <UBadge color="purple" variant="subtle">{{ getLookingForLabel(form.lookingFor) }}</UBadge>
          </div>
        </UCard>
        
        <UCard>
           <template #header>
             <h3 class="font-semibold flex items-center gap-2">
               <UIcon name="i-heroicons-cog-6-tooth" />
               Paramètres
             </h3>
           </template>
           <div class="space-y-2">
             <UButton block variant="ghost" color="gray" icon="i-heroicons-lock-closed">Sécurité</UButton>
             <UButton block variant="ghost" color="gray" icon="i-heroicons-bell">Notifications</UButton>
             <UButton block variant="ghost" color="red" icon="i-heroicons-arrow-left-on-rectangle" @click="authStore.logout()">Déconnexion</UButton>
           </div>
        </UCard>
      </div>

      <!-- Right Column: Edit Form -->
      <div class="lg:col-span-2">
        <UCard>
          <UForm :state="form" @submit="onSubmit" class="space-y-8">
            
            <!-- Personal Info Section -->
            <div>
              <h3 class="text-lg font-semibold mb-4 flex items-center gap-2 border-b pb-2 dark:border-gray-700">
                <UIcon name="i-heroicons-identification" class="text-pink-500" />
                Informations Personnelles
              </h3>
              <div class="grid md:grid-cols-2 gap-6">
                <UFormGroup label="Prénom" name="firstName" required>
                  <UInput v-model="form.firstName" placeholder="Votre prénom" />
                </UFormGroup>

                <UFormGroup label="Date de naissance" name="birthDate" required>
                  <UInput v-model="form.birthDate" type="date" />
                </UFormGroup>

                <UFormGroup label="Genre" name="gender" required>
                  <USelect
                    v-model="form.gender"
                    :options="genderOptions"
                    placeholder="Sélectionnez"
                  />
                </UFormGroup>
                
                <UFormGroup label="Ville" name="city" required>
                  <UInput v-model="form.city" placeholder="Votre ville" icon="i-heroicons-map-pin" />
                </UFormGroup>
              </div>
            </div>

            <!-- Matching Preferences Section -->
            <div>
              <h3 class="text-lg font-semibold mb-4 flex items-center gap-2 border-b pb-2 dark:border-gray-700">
                <UIcon name="i-heroicons-adjustments-horizontal" class="text-purple-500" />
                Préférences de Matching
              </h3>
              
              <div class="space-y-6">
                <UFormGroup label="Je recherche une relation..." name="lookingFor">
                  <div class="grid grid-cols-3 gap-3">
                    <div 
                      v-for="opt in lookingForOptions" 
                      :key="opt.value"
                      class="cursor-pointer border-2 rounded-xl p-3 text-center transition-all hover:border-pink-300"
                      :class="form.lookingFor === opt.value ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20' : 'border-gray-200 dark:border-gray-700'"
                      @click="form.lookingFor = opt.value"
                    >
                      <div class="text-2xl mb-1">{{ opt.icon }}</div>
                      <div class="text-sm font-medium">{{ opt.label }}</div>
                    </div>
                  </div>
                </UFormGroup>

                <UFormGroup label="Intéressé(e) par" name="genderPreference">
                    <div class="flex flex-wrap gap-3">
                        <UCheckbox 
                            v-model="form.genderPreference" 
                            value="male" 
                            label="Hommes" 
                        />
                        <UCheckbox 
                            v-model="form.genderPreference" 
                            value="female" 
                            label="Femmes" 
                        />
                        <UCheckbox 
                            v-model="form.genderPreference" 
                            value="non_binary" 
                            label="Non-binaires" 
                        />
                    </div>
                </UFormGroup>

                <div class="grid md:grid-cols-2 gap-6">
                    <UFormGroup label="Âge minimum" name="ageRangeMin">
                         <URange v-model="form.ageRangeMin" :min="18" :max="99" />
                         <div class="text-right text-sm text-gray-500 mt-1">{{ form.ageRangeMin }} ans</div>
                    </UFormGroup>
                    <UFormGroup label="Âge maximum" name="ageRangeMax">
                         <URange v-model="form.ageRangeMax" :min="18" :max="99" />
                         <div class="text-right text-sm text-gray-500 mt-1">{{ form.ageRangeMax }} ans</div>
                    </UFormGroup>
                </div>
              </div>
            </div>

            <!-- Bio Section -->
            <div>
              <h3 class="text-lg font-semibold mb-4 flex items-center gap-2 border-b pb-2 dark:border-gray-700">
                <UIcon name="i-heroicons-pencil-square" class="text-blue-500" />
                À propos de moi
              </h3>
              <UFormGroup name="bio">
                <UTextarea
                  v-model="form.bio"
                  placeholder="Dites-nous ce qui vous rend unique..."
                  :rows="4"
                  variant="outline"
                />
                <p class="text-xs text-gray-500 mt-1 text-right">{{ form.bio?.length || 0 }}/500 caractères</p>
              </UFormGroup>
            </div>

            <!-- Gallery Section -->
            <div>
              <h3 class="text-lg font-semibold mb-4 flex items-center gap-2 border-b pb-2 dark:border-gray-700">
                <UIcon name="i-heroicons-photo" class="text-orange-500" />
                Ma Galerie
              </h3>
              <div class="grid grid-cols-3 gap-4">
                <div v-for="(photo, index) in form.photos" :key="index" class="relative group aspect-square rounded-xl overflow-hidden border dark:border-gray-700 bg-gray-100">
                  <img :src="photo" class="w-full h-full object-cover" />
                  <button type="button" @click="removePhoto(index)" class="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <UIcon name="i-heroicons-x-mark" class="w-4 h-4" />
                  </button>
                </div>
                
                <div v-if="form.photos.length < 6" class="aspect-square rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center cursor-pointer hover:border-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/10 transition-colors relative">
                   <UIcon name="i-heroicons-plus" class="w-8 h-8 text-gray-400 mb-2" />
                   <span class="text-xs text-gray-500 font-medium">Ajouter</span>
                   <input 
                      type="file" 
                      class="absolute inset-0 opacity-0 cursor-pointer" 
                      accept="image/*" 
                      @change="handleGalleryUpload" 
                      :disabled="galleryUploading"
                   />
                   <div v-if="galleryUploading" class="absolute inset-0 bg-white/50 dark:bg-black/50 flex items-center justify-center">
                      <UIcon name="i-heroicons-arrow-path" class="w-6 h-6 animate-spin text-pink-500" />
                   </div>
                </div>
              </div>
              <p class="text-xs text-gray-500 mt-2">Ajoutez jusqu'à 6 photos pour montrer votre univers.</p>
            </div>

            <!-- Social Links Section -->
            <div>
              <h3 class="text-lg font-semibold mb-4 flex items-center gap-2 border-b pb-2 dark:border-gray-700">
                <UIcon name="i-heroicons-link" class="text-green-500" />
                Mes Réseaux
              </h3>
              <div class="grid md:grid-cols-2 gap-4">
                <UFormGroup label="Instagram" name="socialLinks.instagram">
                  <UInput v-model="form.socialLinks.instagram" placeholder="@pseudo" icon="i-simple-icons-instagram" />
                </UFormGroup>
                <UFormGroup label="Twitter / X" name="socialLinks.twitter">
                  <UInput v-model="form.socialLinks.twitter" placeholder="@pseudo" icon="i-simple-icons-twitter" />
                </UFormGroup>
                <UFormGroup label="TikTok" name="socialLinks.tiktok">
                  <UInput v-model="form.socialLinks.tiktok" placeholder="@pseudo" icon="i-simple-icons-tiktok" />
                </UFormGroup>
                <UFormGroup label="Snapchat" name="socialLinks.snapchat">
                  <UInput v-model="form.socialLinks.snapchat" placeholder="pseudo" icon="i-simple-icons-snapchat" />
                </UFormGroup>
                <UFormGroup label="LinkedIn" name="socialLinks.linkedin">
                  <UInput v-model="form.socialLinks.linkedin" placeholder="URL profil" icon="i-simple-icons-linkedin" />
                </UFormGroup>
                <UFormGroup label="Site Web" name="socialLinks.website">
                  <UInput v-model="form.socialLinks.website" placeholder="https://..." icon="i-heroicons-globe-alt" />
                </UFormGroup>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex items-center justify-end gap-4 pt-4 border-t dark:border-gray-800">
              <span v-if="success" class="text-green-500 text-sm flex items-center gap-1 animate-fade-in">
                 <UIcon name="i-heroicons-check-circle" /> Sauvegardé !
              </span>
              <span v-if="error" class="text-red-500 text-sm flex items-center gap-1 animate-fade-in">
                 <UIcon name="i-heroicons-exclamation-circle" /> {{ error }}
              </span>
              
              <UButton type="submit" color="pink" size="lg" :loading="loading" icon="i-heroicons-check">
                Enregistrer les modifications
              </UButton>
            </div>
          </UForm>
        </UCard>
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
  title: 'Mon profil - YoyoMatch',
})

const authStore = useAuthStore()
const config = useRuntimeConfig()

const genderOptions = [
  { label: 'Homme', value: 'male' },
  { label: 'Femme', value: 'female' },
  { label: 'Non-binaire', value: 'non_binary' },
]

const lookingForOptions = [
  { label: 'Amour', value: 'love', icon: '💕' },
  { label: 'Fun', value: 'casual', icon: '🥂' },
  { label: 'Les deux', value: 'both', icon: '✨' },
]

const form = reactive({
  firstName: '',
  birthDate: '',
  gender: '',
  lookingFor: '', // love, casual, both
  genderPreference: [] as string[],
  ageRangeMin: 18,
  ageRangeMax: 99,
  city: '',
  country: 'France',
  bio: '',
  photoUrl: null as string | null,
  photos: [] as string[],
  socialLinks: {
    instagram: '',
    twitter: '',
    tiktok: '',
    snapchat: '',
    linkedin: '',
    website: ''
  }
})

const loading = ref(false)
const galleryUploading = ref(false)
const error = ref('')
const success = ref(false)
const photoPreview = ref<string | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

function triggerFileInput() {
  fileInput.value?.click()
}

onMounted(async () => {
  try {
    const response = await $fetch<{ success: boolean; data: any }>(
      `${config.public.apiBase}/profile`,
      { credentials: 'include' }
    )
    if (response.success && response.data) {
      // Format date for input type="date"
      const data = { ...response.data }
      if (data.birthDate) {
        data.birthDate = new Date(data.birthDate).toISOString().split('T')[0]
      }
      // Ensure defaults
      if (!data.genderPreference) data.genderPreference = []
      if (!data.ageRangeMin) data.ageRangeMin = 18
      if (!data.ageRangeMax) data.ageRangeMax = 50
      if (!data.photos) data.photos = []
      if (!data.socialLinks) data.socialLinks = { instagram: '', twitter: '', tiktok: '', snapchat: '', linkedin: '', website: '' }
      
      Object.assign(form, data)
    }
  } catch (e) {
    // No profile yet
  }
})

async function handleGalleryUpload(event: Event) {
    const input = event.target as HTMLInputElement
    if (!input.files?.length) return

    const file = input.files[0]
    const formData = new FormData()
    formData.append('photo', file)

    galleryUploading.value = true
    try {
        const response = await $fetch<{ success: boolean; data: { photoUrl: string } }>(
            `${config.public.apiBase}/profile/gallery-photo`, 
            {
                method: 'POST',
                body: formData,
                credentials: 'include'
            }
        )
        if (response.success) {
            form.photos.push(response.data.photoUrl)
        }
    } catch (e) {
        console.error('Gallery upload failed', e)
        error.value = "Erreur lors de l'upload"
    } finally {
        galleryUploading.value = false
        // Reset input
        input.value = ''
    }
}

function removePhoto(index: number) {
    form.photos.splice(index, 1)
}

async function handlePhotoUpload(event: Event) {
  const input = event.target as HTMLInputElement
  if (!input.files?.length) return

  const file = input.files[0]
  photoPreview.value = URL.createObjectURL(file)

  const formData = new FormData()
  formData.append('photo', file)

  try {
    const response = await $fetch<{ success: boolean; data: { photoUrl: string } }>(
      `${config.public.apiBase}/profile/photo`, 
      {
        method: 'POST',
        body: formData,
        credentials: 'include'
      }
    )
    if (response.success) {
        form.photoUrl = response.data.photoUrl
        // Update auth user profile in store if needed
        if (authStore.user?.profile) {
            authStore.user.profile.photoUrl = response.data.photoUrl
        }
    }
  } catch (e) {
    console.error('Upload failed', e)
    error.value = "Erreur lors de l'upload de la photo"
  }
}

async function onSubmit() {
  loading.value = true
  error.value = ''
  success.value = false

  try {
    const method = authStore.user?.profile ? 'PUT' : 'POST'
    await $fetch(`${config.public.apiBase}/profile`, {
      method,
      body: form,
      credentials: 'include',
    })
    success.value = true
    await authStore.fetchUser()
    
    // Auto hide success message
    setTimeout(() => success.value = false, 3000)
  } catch (e: any) {
    error.value = e.data?.error?.message || 'Erreur lors de la sauvegarde'
  } finally {
    loading.value = false
  }
}

function getAge(dateString: string) {
    if (!dateString) return '?'
    const today = new Date()
    const birthDate = new Date(dateString)
    let age = today.getFullYear() - birthDate.getFullYear()
    const m = today.getMonth() - birthDate.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--
    }
    return age
}

function getGenderLabel(val: string) {
    const opt = genderOptions.find(o => o.value === val)
    return opt ? opt.label : 'Non spécifié'
}

function getLookingForLabel(val: string) {
    const opt = lookingForOptions.find(o => o.value === val)
    return opt ? opt.label : 'Non spécifié'
}
</script>
