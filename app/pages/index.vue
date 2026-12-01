<script setup lang="ts">
import { site } from '~/data/site'

// index.vue responsibility: page-level SEO + composing section components.
// No business logic, no large static arrays, no raw section markup here.
// (content -> app/data, logic -> app/composables, types -> app/types)
useSeoMeta({
  title: site.name,
  description: site.description,
  ogTitle: site.name,
  ogDescription: site.description,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div>
    <!-- Compose landing sections. Lazy-load heavy below-the-fold sections. -->
    <LandingHero />
    <LazyLandingFeatures />
  </div>
</template>
