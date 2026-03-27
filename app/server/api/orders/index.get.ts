defineRouteMeta({
  middleware: ['auth'],
})

type Order = {
  id: number
  tableId: number
  total: number
  createdAt: string
  items: Array<{ menuItemId: number; name: string; price: number; qty: number }>
}

const STATE: { orders: Order[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = { orders: [] })

export default defineEventHandler(async () => {
  return STATE.orders.slice().reverse()
})

