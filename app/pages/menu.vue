<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useMenuStore } from '~/stores/useMenuStore'

definePageMeta({
  middleware: ['auth'],
})

const menu = useMenuStore()
const { items, loading, error } = storeToRefs(menu)

const name = ref('')
const category = ref('Coffee')
const price = ref<number | null>(null)

onMounted(() => {
  if (!items.value.length) menu.fetchMenu()
})

async function onCreate() {
  if (!name.value.trim() || price.value == null) return
  await menu.createItem({
    name: name.value.trim(),
    category: category.value.trim() || 'Other',
    price: Number(price.value),
  })
  name.value = ''
  price.value = null
}
</script>

<template>
  <div class="min-h-screen">
    <AppNav />
    <main class="mx-auto max-w-7xl space-y-4 px-4 pb-8">
      <section class="card p-4">
        <div class="mb-3 flex items-center justify-between">
          <div class="text-sm font-semibold">Menu items</div>
          <button class="btn text-sm" :disabled="loading" @click="menu.fetchMenu()">Refresh</button>
        </div>

        <div class="grid grid-cols-1 gap-3 md:grid-cols-4">
          <input v-model="name" class="input md:col-span-2" placeholder="Name" />
          <input v-model="category" class="input" placeholder="Category" />
          <input v-model.number="price" class="input" type="number" step="0.01" placeholder="Price" />
        </div>
        <div class="mt-3 flex items-center justify-end">
          <button class="btn btn-primary" @click="onCreate">Add item</button>
        </div>

        <div v-if="error" class="mt-3 text-sm text-red-200">{{ error }}</div>
      </section>

      <section class="card p-4">
        <div class="grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-4">
          <div v-for="m in items" :key="m.id" class="card p-3">
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="text-sm font-semibold">{{ m.name }}</div>
                <div class="text-xs text-gray-300/80">{{ m.category }}</div>
              </div>
              <div class="text-sm font-semibold text-sky-200">${{ m.price.toFixed(2) }}</div>
            </div>
            <div class="mt-3 flex items-center justify-end">
              <button class="btn btn-danger text-sm" @click="menu.deleteItem(m.id)">Delete</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
