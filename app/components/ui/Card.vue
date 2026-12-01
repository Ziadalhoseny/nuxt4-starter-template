<script setup lang="ts">
/** UiCard — layout primitive with header / default / footer slots. */
interface Props {
  /** Optional accessible label when the card has no visible heading. */
  ariaLabel?: string
}

defineProps<Props>()
</script>

<template>
  <section class="rounded-card border border-ink/10 bg-surface p-5 shadow-sm" :aria-label="ariaLabel">
    <header v-if="$slots.header" class="mb-3">
      <slot name="header" />
    </header>

    <slot />

    <footer v-if="$slots.footer" class="mt-4 border-t border-ink/10 pt-3">
      <slot name="footer" />
    </footer>
  </section>
</template>
