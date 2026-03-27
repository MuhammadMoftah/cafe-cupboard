<script setup lang="ts">
const links = [
  { to: '/', label: 'POS' },
  { to: '/menu', label: 'Menu' },
  { to: '/reports', label: 'Reports' },
]
</script>

<template>
  <header class="mx-auto max-w-7xl px-4 py-4">
    <div class="card flex items-center justify-between px-4 py-3">
      <div class="flex items-center gap-3">
        <div class="h-9 w-9 rounded-xl bg-sky-400/20 ring-1 ring-sky-400/30" />
        <div class="leading-tight">
          <div class="text-sm font-semibold">Cafe Cupboard</div>
          <div class="text-xs text-gray-300/80">POS</div>
        </div>
      </div>

      <nav class="flex items-center gap-2">
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="btn text-sm"
          active-class="btn-primary"
        >
          {{ l.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
