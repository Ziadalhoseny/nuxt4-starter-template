<script setup lang="ts">
/**
 * UiBtn — base button primitive. Semantic <button>, no visual magic values.
 * Styling uses Tailwind v4 `@theme` tokens (e.g. `bg-brand`, `rounded-card`).
 */
type BtnVariant = 'solid' | 'outline' | 'ghost'

interface Props {
  /** Native button type. */
  type?: 'button' | 'submit' | 'reset'
  variant?: BtnVariant
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'solid',
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

// Keep variant -> class mapping in one place; no deep nesting.
const VARIANT_CLASS: Record<BtnVariant, string> = {
  solid: 'bg-brand text-white hover:bg-brand-strong',
  outline: 'border border-brand text-brand hover:bg-brand/10',
  ghost: 'text-ink hover:bg-ink/5',
}

const buttonClass = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-card px-4 py-2 font-medium transition',
  'disabled:cursor-not-allowed disabled:opacity-50',
  VARIANT_CLASS[props.variant],
])

function onClick(event: MouseEvent) {
  // Early return; do not emit when disabled.
  if (props.disabled) return
  emit('click', event)
}
</script>

<template>
  <button :type="props.type" :disabled="props.disabled" :class="buttonClass" @click="onClick">
    <slot />
  </button>
</template>
