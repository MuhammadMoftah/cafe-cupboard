<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useMenuStore } from '~/stores/useMenuStore'
import { useOrderStore } from '~/stores/useOrderStore'

const menuStore = useMenuStore()
const orderStore = useOrderStore()
const { items, loading } = storeToRefs(menuStore)

onMounted(() => {
  if (!items.value.length) menuStore.fetchMenu()
})
</script>

<template>
  <section class="card p-4">
    <div class="mb-3 flex items-center justify-between">
      <div class="text-sm font-semibold">Menu</div>
      <button class="btn text-sm" :disabled="loading" @click="menuStore.fetchMenu()">
        Refresh
      </button>
    </div>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <button
        v-for="m in items"
        :key="m.id"
        class="card px-3 py-3 text-left hover:bg-white/5"
        @click="orderStore.addItem(m)"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-sm font-semibold">{{ m.name }}</div>
            <div class="text-xs text-gray-300/80">{{ m.category }}</div>
          </div>
          <div class="text-sm font-semibold text-sky-200">${{ m.price.toFixed(2) }}</div>
        </div>
      </button>
    </div>
  </section>
</template>
