import { defineStore } from 'pinia'

type User = { id: number; username: string; role: string }

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isLoggedIn = computed(() => Boolean(token.value))

  function authHeader() {
    return token.value ? { Authorization: `Bearer ${token.value}` } : {}
  }

  async function login(payload: { username: Ref<string> | string; password: Ref<string> | string }) {
    loading.value = true
    error.value = null
    try {
      const username = typeof payload.username === 'string' ? payload.username : payload.username.value
      const password = typeof payload.password === 'string' ? payload.password : payload.password.value

      const res = await $fetch<{ token: string; user: User }>('/api/auth/login', {
        method: 'POST',
        body: { username, password },
      })
      token.value = res.token
      user.value = res.user
    } catch (e: any) {
      error.value = e?.data?.message ?? e?.statusMessage ?? e?.message ?? 'Login failed'
      token.value = null
      user.value = null
    } finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null
    user.value = null
  }

  return { token, user, loading, error, isLoggedIn, authHeader, login, logout }
})

