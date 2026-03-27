<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useTablesStore } from '~/stores/useTablesStore'

const tablesStore = useTablesStore()
const { tables, activeTableId, loading } = storeToRefs(tablesStore)

onMounted(() => {
  if (!tables.value.length) tablesStore.fetchTables()
})
</script>

<template>
  <section class="card p-4">
    <div class="mb-3 flex items-center justify-between">
      <div class="text-sm font-semibold">Tables</div>
      <button class="btn text-sm" :disabled="loading" @click="tablesStore.fetchTables()">
        Refresh
      </button>
    </div>

    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <button
        v-for="t in tables"
        :key="t.id"
        class="card px-3 py-3 text-left ring-1 ring-transparent transition"
        :class="[
          t.id === activeTableId ? 'ring-sky-400/50 bg-sky-400/10' : 'hover:bg-white/5',
        ]"
        @click="tablesStore.setActiveTable(t.id)"
      >
        <div class="text-sm font-semibold">#{{ t.name }}</div>
        <div class="text-xs text-gray-300/80">
          {{ t.status }}
        </div>
      </button>
    </div>
  </section>
</template>
