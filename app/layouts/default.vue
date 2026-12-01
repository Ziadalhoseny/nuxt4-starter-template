<script setup lang="ts">
// Provide shared state once at the layout root; descendants use useCounter().
provideCounter(0)
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface text-ink">
    <LayoutHeader />

    <main class="mx-auto w-full max-w-app flex-1 px-4 py-8">
      <slot />
    </main>

    <LayoutFooter />
  </div>
</template>
