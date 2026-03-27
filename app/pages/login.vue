<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthStore } from '~/stores/useAuthStore'

definePageMeta({
  layout: false,
})

const auth = useAuthStore()
const { loading, error, user } = storeToRefs(auth)

const username = ref('admin')
const password = ref('admin')

watchEffect(() => {
  if (user.value) navigateTo('/')
})
</script>

<template>
  <div class="min-h-screen px-4 py-10">
    <div class="mx-auto max-w-md">
      <div class="card p-6">
        <div class="mb-1 text-lg font-semibold">Sign in</div>
        <div class="mb-5 text-sm text-gray-300/80">Use your staff account.</div>

        <form
          class="space-y-3"
          @submit.prevent="auth.login({ username, password })"
        >
          <div>
            <label class="mb-1 block text-xs text-gray-300/80">Username</label>
            <input v-model="username" class="input" autocomplete="username" />
          </div>
          <div>
            <label class="mb-1 block text-xs text-gray-300/80">Password</label>
            <input
              v-model="password"
              class="input"
              type="password"
              autocomplete="current-password"
            />
          </div>

          <div v-if="error" class="text-sm text-red-200">{{ error }}</div>

          <button class="btn btn-primary w-full" :disabled="loading" type="submit">
            {{ loading ? 'Signing in...' : 'Login' }}
          </button>
        </form>
      </div>

      <div class="mt-3 text-xs text-gray-300/70">
        Default dev user: <span class="font-semibold">admin / admin</span>
      </div>
    </div>
  </div>
</template>
