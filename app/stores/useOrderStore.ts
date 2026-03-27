import { defineStore } from 'pinia'
import { useAuthStore } from './useAuthStore'
import type { MenuItem } from './useMenuStore'

type LineItem = { menuItemId: number; name: string; price: number; qty: number }

export const useOrderStore = defineStore('order', () => {
  const auth = useAuthStore()
  const lineItems = ref<LineItem[]>([])
  const placingOrder = ref(false)
  const lastError = ref<string | null>(null)

  const total = computed(() =>
    lineItems.value.reduce((sum, li) => sum + li.price * li.qty, 0),
  )

  function addItem(item: MenuItem) {
    const existing = lineItems.value.find((x) => x.menuItemId === item.id)
    if (existing) existing.qty += 1
    else lineItems.value.unshift({ menuItemId: item.id, name: item.name, price: item.price, qty: 1 })
  }

  function inc(menuItemId: number) {
    const li = lineItems.value.find((x) => x.menuItemId === menuItemId)
    if (li) li.qty += 1
  }

  function dec(menuItemId: number) {
    const li = lineItems.value.find((x) => x.menuItemId === menuItemId)
    if (!li) return
    li.qty -= 1
    if (li.qty <= 0) lineItems.value = lineItems.value.filter((x) => x.menuItemId !== menuItemId)
  }

  function clear() {
    lineItems.value = []
    lastError.value = null
  }

  async function placeOrder(tableId: number) {
    placingOrder.value = true
    lastError.value = null
    try {
      const res = await $fetch('/api/orders', {
        method: 'POST',
        headers: auth.authHeader(),
        body: {
          tableId,
          items: lineItems.value,
        },
      })
      clear()
      return res
    } catch (e: any) {
      lastError.value = e?.data?.message ?? e?.message ?? 'Failed to place order'
      throw e
    } finally {
      placingOrder.value = false
    }
  }

  return { lineItems, total, placingOrder, lastError, addItem, inc, dec, clear, placeOrder }
})

