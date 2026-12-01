<script setup lang="ts">
import { site } from '~/data/site'

// App-level shared state provided in app/layouts/default.vue.
const count = useCounter()
</script>

<template>
  <header class="border-b border-ink/10 bg-surface">
    <div class="mx-auto flex max-w-app items-center justify-between px-4 py-3">
      <span class="font-semibold text-ink">{{ site.name }}</span>

      <nav aria-label="Primary" class="flex items-center gap-4">
        <slot />
        <!-- Demonstrates shared state via provide/inject (see app/composables/useCounter.ts). -->
        <UiBtn variant="ghost" @click="count++">
          Count: {{ count }}
        </UiBtn>
      </nav>
    </div>
  </header>
</template>
