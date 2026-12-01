<script setup lang="ts">
import { hero } from '~/data/landing'
import { site } from '~/data/site'

// Scroll to the (lazy-loaded) features section. Client-side only: runs on user click.
function scrollToFeatures() {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section aria-labelledby="hero-heading" class="py-12 text-center">
    <h1 id="hero-heading" class="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
      {{ hero.heading }}
    </h1>

    <p class="mx-auto mt-4 max-w-2xl text-lg text-muted">
      {{ hero.tagline }}
    </p>

    <p class="sr-only">
      {{ site.description }}
    </p>

    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <UiBtn @click="scrollToFeatures">
        {{ hero.primaryCta.label }}
      </UiBtn>
    </div>
  </section>
</template>
