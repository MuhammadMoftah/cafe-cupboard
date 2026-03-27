defineRouteMeta({
  middleware: ['auth'],
})

type CreateTableBody = { name?: string }
type Table = { id: number; name: string; status: 'available' | 'occupied' }

const STATE: { tables: Table[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = { tables: [] })

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as CreateTableBody
  const name = (body.name ?? '').trim()
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Missing name' })

  const id = (STATE.tables.at(-1)?.id ?? 0) + 1
  const t: Table = { id, name, status: 'available' }
  STATE.tables.push(t)
  return t
})

