type Table = { id: number; name: string; status: 'available' | 'occupied' }

const STATE: { tables: Table[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = {
    tables: [
      { id: 1, name: '1', status: 'available' },
      { id: 2, name: '2', status: 'available' },
      { id: 3, name: '3', status: 'occupied' },
      { id: 4, name: '4', status: 'available' },
    ],
  })

export default defineEventHandler(async () => {
  return STATE.tables
})

