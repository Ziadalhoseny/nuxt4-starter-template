<script setup lang="ts">
import type { NuxtError } from '#app'

/**
 * Dedicated error page rendered by Nuxt for fatal errors and unknown routes (404).
 * Receives Nuxt's typed `error` prop. `clearError({ redirect: '/' })` resets the
 * error state and returns home safely.
 */
const props = defineProps<{
  error: NuxtError
}>()

// Normalize defensively: `statusCode` should always be present, but never trust it blindly.
const statusCode = computed(() => props.error?.statusCode ?? 500)

const isNotFound = computed(() => statusCode.value === 404)
const isServerError = computed(() => statusCode.value >= 500)

// Clear visual hierarchy: a friendly title per error class.
const title = computed(() => {
  if (isNotFound.value) return 'Page not found'
  if (isServerError.value) return 'Something went wrong'
  return props.error?.statusMessage || 'An unexpected error occurred'
})

// User-friendly message; never surface raw internals to end users for server errors.
const message = computed(() => {
  if (isNotFound.value) {
    return "Sorry, we couldn't find the page you're looking for. It may have moved or no longer exists."
  }
  if (isServerError.value) {
    return 'Our server ran into a problem. Please try again in a moment.'
  }
  return props.error?.message || props.error?.statusMessage || 'An unexpected error occurred. Please try again.'
})

function handleError() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <main
    class="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12 text-center text-ink"
    role="alert"
  >
    <p class="text-sm font-semibold uppercase tracking-widest text-brand">
      Error {{ statusCode }}
    </p>

    <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
      {{ title }}
    </h1>

    <p class="mx-auto mt-4 max-w-md text-base text-muted sm:text-lg">
      {{ message }}
    </p>

    <UiBtn class="mt-8" @click="handleError">
      Return home
    </UiBtn>
  </main>
</template>
