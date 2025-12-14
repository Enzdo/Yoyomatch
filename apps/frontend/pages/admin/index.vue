<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
    <div class="max-w-7xl mx-auto">
      <div class="mb-8 flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <UButton to="/dashboard" color="gray" variant="ghost" icon="i-heroicons-arrow-left">
          Retour au site
        </UButton>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <UCard v-for="stat in stats" :key="stat.label" class="border-l-4" :class="stat.colorClass">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ stat.label }}</p>
              <p class="text-3xl font-bold mt-1">{{ stat.value }}</p>
            </div>
            <div :class="`p-3 rounded-full ${stat.bgClass}`">
              <UIcon :name="stat.icon" class="w-6 h-6" :class="stat.textClass" />
            </div>
          </div>
        </UCard>
      </div>

      <!-- Users Table -->
      <UCard>
        <template #header>
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold">Utilisateurs</h2>
            <div class="flex gap-2">
              <UInput v-model="search" placeholder="Rechercher..." icon="i-heroicons-magnifying-glass" />
              <UButton color="gray" variant="ghost" icon="i-heroicons-arrow-path" @click="fetchUsers" />
            </div>
          </div>
        </template>

        <UTable 
          :rows="users" 
          :columns="columns" 
          :loading="loading"
        >
          <template #profile-data="{ row }">
            {{ row.profile?.firstName || '—' }}
          </template>

          <template #role-data="{ row }">
            <UBadge :color="row.role === 'admin' ? 'purple' : 'gray'" variant="subtle">
              {{ row.role }}
            </UBadge>
          </template>
          
          <template #subscription-data="{ row }">
            <UBadge :color="row.subscriptionActive ? 'green' : 'gray'" variant="subtle">
              {{ row.subscriptionActive ? 'Actif' : 'Inactif' }}
            </UBadge>
          </template>

          <template #actions-data="{ row }">
            <UDropdown :items="getActionItems(row)">
              <UButton color="gray" variant="ghost" icon="i-heroicons-ellipsis-horizontal" />
            </UDropdown>
          </template>
        </UTable>

        <div class="flex justify-end pt-4 border-t dark:border-gray-800">
          <UPagination v-model="page" :total="totalUsers" :page-count="limit" />
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
})

const config = useRuntimeConfig()
const toast = useToast()

// Stats
const statsData = ref({
  totalUsers: 0,
  activeSubscriptions: 0,
  totalMatches: 0,
  recentSignups: 0
})

const stats = computed(() => [
  { 
    label: 'Utilisateurs', 
    value: statsData.value.totalUsers, 
    icon: 'i-heroicons-users',
    colorClass: 'border-blue-500',
    bgClass: 'bg-blue-100 dark:bg-blue-900/30',
    textClass: 'text-blue-600'
  },
  { 
    label: 'Abonnements Actifs', 
    value: statsData.value.activeSubscriptions, 
    icon: 'i-heroicons-star',
    colorClass: 'border-yellow-500',
    bgClass: 'bg-yellow-100 dark:bg-yellow-900/30',
    textClass: 'text-yellow-600'
  },
  { 
    label: 'Matchs Réussis', 
    value: statsData.value.totalMatches, 
    icon: 'i-heroicons-heart',
    colorClass: 'border-pink-500',
    bgClass: 'bg-pink-100 dark:bg-pink-900/30',
    textClass: 'text-pink-600'
  },
  { 
    label: 'Nouveaux (30j)', 
    value: statsData.value.recentSignups, 
    icon: 'i-heroicons-chart-bar',
    colorClass: 'border-green-500',
    bgClass: 'bg-green-100 dark:bg-green-900/30',
    textClass: 'text-green-600'
  },
])

// Users
const loading = ref(false)
const users = ref([])
const totalUsers = ref(0)
const page = ref(1)
const limit = 10
const search = ref('')

const columns = [
  { key: 'email', label: 'Email' },
  { key: 'profile', label: 'Prénom' },
  { key: 'role', label: 'Rôle' },
  { key: 'subscription', label: 'Abonnement' },
  { key: 'actions', label: '' }
]

const getActionItems = (row: any) => [
  [{
    label: row.role === 'admin' ? 'Rétrograder User' : 'Promouvoir Admin',
    icon: 'i-heroicons-shield-check',
    click: () => toggleRole(row.id)
  }]
]

async function fetchStats() {
  try {
    const res = await $fetch<any>(`${config.public.apiBase}/admin/stats`, { credentials: 'include' })
    if (res.success) {
      statsData.value = res.data
    }
  } catch (e: any) {
    console.error('Fetch Stats Error:', e)
    if (e.response?.status === 403) {
      navigateTo('/dashboard')
      toast.add({ title: 'Accès refusé', color: 'red' })
    } else if (e.response?.status === 401) {
      navigateTo('/login')
      toast.add({ title: 'Session expirée', color: 'red' })
    } else {
      toast.add({ title: 'Erreur chargement stats', description: e.message, color: 'red' })
    }
  }
}

async function fetchUsers() {
  loading.value = true
  try {
    const res = await $fetch<any>(`${config.public.apiBase}/admin/users`, {
      params: { page: page.value, limit, search: search.value },
      credentials: 'include'
    })
    if (res.success) {
      users.value = res.data.data
      totalUsers.value = res.data.meta.total
    }
  } catch (e: any) {
    console.error('Fetch Users Error:', e)
    toast.add({ title: 'Erreur chargement utilisateurs', description: e.message || 'Erreur inconnue', color: 'red' })
  } finally {
    loading.value = false
  }
}

async function toggleRole(userId: string) {
  try {
    await $fetch(`${config.public.apiBase}/admin/users/${userId}/toggle-role`, {
      method: 'POST',
      credentials: 'include'
    })
    toast.add({ title: 'Rôle mis à jour', color: 'green' })
    fetchUsers()
  } catch (e) {
    toast.add({ title: 'Erreur', color: 'red' })
  }
}

watch([page, search], () => {
  fetchUsers()
})

onMounted(() => {
  fetchStats()
  fetchUsers()
})
</script>
