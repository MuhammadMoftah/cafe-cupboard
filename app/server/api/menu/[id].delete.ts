defineRouteMeta({
  middleware: ['auth'],
})

type MenuItem = { id: number; name: string; category: string; price: number }

const STATE: { menu: MenuItem[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = { menu: [] })

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isFinite(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid id' })

  const idx = STATE.menu.findIndex((m) => m.id === id)
  if (idx === -1) throw createError({ statusCode: 404, statusMessage: 'Not found' })

  const [removed] = STATE.menu.splice(idx, 1)
  return removed
})

