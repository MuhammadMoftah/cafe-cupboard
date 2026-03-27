type MenuItem = { id: number; name: string; category: string; price: number }

const STATE: { menu: MenuItem[] } = (globalThis as any).__cupboard_state__ ??
  ((globalThis as any).__cupboard_state__ = {
    menu: [
      { id: 1, name: 'Espresso', category: 'Coffee', price: 2.5 },
      { id: 2, name: 'Latte', category: 'Coffee', price: 3.75 },
      { id: 3, name: 'Croissant', category: 'Bakery', price: 2.25 },
      { id: 4, name: 'Iced Tea', category: 'Drinks', price: 2.0 },
    ],
  })

export default defineEventHandler(async () => {
  return STATE.menu
})

