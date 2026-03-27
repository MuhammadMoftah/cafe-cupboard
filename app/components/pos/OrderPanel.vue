<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useOrderStore } from '~/stores/useOrderStore'
import { useTablesStore } from '~/stores/useTablesStore'

const orderStore = useOrderStore()
const tablesStore = useTablesStore()

const { lineItems, total, placingOrder, lastError } = storeToRefs(orderStore)
const { activeTableId, tables } = storeToRefs(tablesStore)

const activeTableName = computed(() => {
  const t = tables.value.find((x) => x.id === activeTableId.value)
  return t?.name ?? '-'
})
</script>

<template>
  <aside class="card p-4">
    <div class="mb-3 flex items-center justify-between">
      <div>
        <div class="text-sm font-semibold">Order</div>
        <div class="text-xs text-gray-300/80">Table: {{ activeTableName }}</div>
      </div>
      <button class="btn text-sm" :disabled="!lineItems.length" @click="orderStore.clear()">
        Clear
      </button>
    </div>

    <div v-if="!lineItems.length" class="text-sm text-gray-300/80">No items yet.</div>

    <div v-else class="space-y-2">
      <div v-for="li in lineItems" :key="li.menuItemId" class="card px-3 py-2">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-sm font-semibold">{{ li.name }}</div>
            <div class="text-xs text-gray-300/80">${{ li.price.toFixed(2) }}</div>
          </div>
          <div class="flex items-center gap-2">
            <button class="btn text-sm" @click="orderStore.dec(li.menuItemId)">-</button>
            <div class="min-w-8 text-center text-sm font-semibold">{{ li.qty }}</div>
            <button class="btn text-sm" @click="orderStore.inc(li.menuItemId)">+</button>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
      <div class="text-sm font-semibold">Total</div>
      <div class="text-sm font-semibold text-sky-200">${{ total.toFixed(2) }}</div>
    </div>

    <div v-if="lastError" class="mt-3 text-sm text-red-200">
      {{ lastError }}
    </div>

    <button
      class="btn btn-primary mt-3 w-full"
      :disabled="placingOrder || !lineItems.length || !activeTableId"
      @click="orderStore.placeOrder(activeTableId!)"
    >
      {{ placingOrder ? 'Placing...' : 'Place order' }}
    </button>
  </aside>
</template>
