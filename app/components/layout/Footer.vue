<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <footer class="border-t border-ink/10 px-4 py-6 text-center text-sm text-muted">
    <p>&copy; {{ new Date().getFullYear() }} {{ site.name }}. Built with Nuxt 4.</p>
  </footer>
</template>
