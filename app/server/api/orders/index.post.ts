defineRouteMeta({
  middleware: ['auth'],
})

type PlaceOrderBody = {
  tableId?: number
  items?: Array<{ menuItemId: number; name: string; price: number; qty: number }>
}

type Order = {
  id: number
  tableId: number
  total: number
  createdAt: string
  items: Array<{ menuItemId: number; name: string; price: number; qty: number }>
}

const STATE: { orders: Order[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = { orders: [] })

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as PlaceOrderBody
  const tableId = Number(body.tableId)
  const items = Array.isArray(body.items) ? body.items : []

  if (!Number.isFinite(tableId) || tableId <= 0) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid tableId' })
  }
  if (!items.length) {
    throw createError({ statusCode: 400, statusMessage: 'No items' })
  }

  const total = items.reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0)
  const id = (STATE.orders.at(-1)?.id ?? 0) + 1
  const order: Order = {
    id,
    tableId,
    total: Math.round(total * 100) / 100,
    createdAt: new Date().toISOString(),
    items: items.map((x) => ({
      menuItemId: Number(x.menuItemId),
      name: String(x.name),
      price: Number(x.price),
      qty: Number(x.qty),
    })),
  }

  STATE.orders.push(order)
  return order
})

