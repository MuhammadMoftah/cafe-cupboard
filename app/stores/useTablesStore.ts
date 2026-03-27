import { defineStore } from 'pinia'
import { useAuthStore } from './useAuthStore'

export type Table = { id: number; name: string; status: 'available' | 'occupied' }

export const useTablesStore = defineStore('tables', () => {
  const auth = useAuthStore()
  const tables = ref<Table[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const activeTableId = ref<number | null>(1)

  function setActiveTable(id: number) {
    activeTableId.value = id
  }

  async function fetchTables() {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<Table[]>('/api/tables', {
        headers: auth.authHeader(),
      })
      tables.value = res
      if (!activeTableId.value && tables.value.length) activeTableId.value = tables.value[0]!.id
    } catch (e: any) {
      error.value = e?.data?.message ?? e?.message ?? 'Failed to load tables'
    } finally {
      loading.value = false
    }
  }

  return { tables, loading, error, activeTableId, setActiveTable, fetchTables }
})

