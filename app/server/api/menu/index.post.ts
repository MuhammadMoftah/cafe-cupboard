defineRouteMeta({
  middleware: ['auth'],
})

type MenuItem = { id: number; name: string; category: string; price: number }
type CreateMenuBody = { name?: string; category?: string; price?: number }

const STATE: { menu: MenuItem[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = { menu: [] })

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as CreateMenuBody
  const name = (body.name ?? '').trim()
  const category = (body.category ?? 'Other').trim() || 'Other'
  const price = Number(body.price)

  if (!name || !Number.isFinite(price)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payload' })
  }

  const id = (STATE.menu.at(-1)?.id ?? 0) + 1
  const item: MenuItem = { id, name, category, price }
  STATE.menu.push(item)
  return item
})

