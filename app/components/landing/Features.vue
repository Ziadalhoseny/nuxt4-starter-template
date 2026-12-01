<script setup lang="ts">
import { landingFeatures } from '~/data/landing'

// Static dataset: plain array, no reactivity, no watchers, single source in app/data/.
const features = landingFeatures
</script>

<template>
  <section id="features" aria-labelledby="features-heading" class="py-12">
    <h2 id="features-heading" class="mb-6 text-2xl font-semibold text-ink">
      Features
    </h2>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UiCard v-for="feature in features" :key="feature.id">
        <template #header>
          <div class="flex items-center gap-2">
            <Icon :name="feature.icon" class="size-5 text-brand" aria-hidden="true" />
            <h3 class="font-semibold text-ink">{{ feature.title }}</h3>
          </div>
        </template>

        <p class="text-sm text-muted">{{ feature.description }}</p>
      </UiCard>
    </div>
  </section>
</template>
