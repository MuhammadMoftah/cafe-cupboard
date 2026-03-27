import { defineStore } from 'pinia'
import { useAuthStore } from './useAuthStore'

export type MenuItem = { id: number; name: string; category: string; price: number }

export const useMenuStore = defineStore('menu', () => {
  const auth = useAuthStore()
  const items = ref<MenuItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchMenu() {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<MenuItem[]>('/api/menu', { headers: auth.authHeader() })
      items.value = res
    } catch (e: any) {
      error.value = e?.data?.message ?? e?.message ?? 'Failed to load menu'
    } finally {
      loading.value = false
    }
  }

  async function createItem(payload: { name: string; category: string; price: number }) {
    loading.value = true
    error.value = null
    try {
      const created = await $fetch<MenuItem>('/api/menu', {
        method: 'POST',
        headers: auth.authHeader(),
        body: payload,
      })
      items.value = [created, ...items.value]
    } catch (e: any) {
      error.value = e?.data?.message ?? e?.message ?? 'Failed to create item'
    } finally {
      loading.value = false
    }
  }

  async function deleteItem(id: number) {
    loading.value = true
    error.value = null
    try {
      await $fetch(`/api/menu/${id}`, {
        method: 'DELETE',
        headers: auth.authHeader(),
      })
      items.value = items.value.filter((x) => x.id !== id)
    } catch (e: any) {
      error.value = e?.data?.message ?? e?.message ?? 'Failed to delete item'
    } finally {
      loading.value = false
    }
  }

  return { items, loading, error, fetchMenu, createItem, deleteItem }
})

