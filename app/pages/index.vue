<script setup lang="ts">
definePageMeta({
  middleware: ["auth"],
});
</script>

<template>
  <div class="min-h-screen">
    <!-- <AppNav /> -->
    <main
      class="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 pb-8 lg:grid-cols-[1fr_1.2fr_0.8fr]"
    >
      <!-- <TableGrid />
      <MenuGrid />
      <OrderPanel /> -->
    </main>
  </div>
</template>
