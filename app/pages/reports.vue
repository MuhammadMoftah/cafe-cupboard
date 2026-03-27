<script setup lang="ts">
import { useAuthStore } from '~/stores/useAuthStore'

definePageMeta({
  middleware: ['auth'],
})

const auth = useAuthStore()
const orders = ref<any[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    const res = await $fetch('/api/orders', {
      headers: auth.authHeader(),
    })
    orders.value = Array.isArray(res) ? res : []
  } catch (e: any) {
    error.value = e?.data?.message ?? e?.message ?? 'Failed to load'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="min-h-screen">
    <AppNav />
    <main class="mx-auto max-w-7xl space-y-4 px-4 pb-8">
      <section class="card p-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm font-semibold">Reports</div>
            <div class="text-xs text-gray-300/80">Recent orders</div>
          </div>
          <button class="btn text-sm" :disabled="loading" @click="load">Refresh</button>
        </div>
        <div v-if="error" class="mt-3 text-sm text-red-200">{{ error }}</div>
      </section>

      <section class="card p-4">
        <div v-if="loading" class="text-sm text-gray-300/80">Loading…</div>
        <div v-else-if="!orders.length" class="text-sm text-gray-300/80">No orders yet.</div>
        <div v-else class="space-y-2">
          <div v-for="o in orders" :key="o.id" class="card px-3 py-3">
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="text-sm font-semibold">Order #{{ o.id }}</div>
                <div class="text-xs text-gray-300/80">
                  Table: {{ o.tableId }} • {{ new Date(o.createdAt).toLocaleString() }}
                </div>
              </div>
              <div class="text-sm font-semibold text-sky-200">${{ Number(o.total ?? 0).toFixed(2) }}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
