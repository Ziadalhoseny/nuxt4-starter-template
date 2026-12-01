import type { InjectionKey, Ref } from 'vue'

/**
 * Shared-state example using Vue 3 provide/inject (no global store needed).
 *
 * `provideCounter()` creates the state and provides it (call once in a parent,
 * e.g. app/layouts/default.vue). `useCounter()` reads it in any descendant.
 * Keep `count` a `ref`; expose derived values with `computed`, not watchers.
 */
export const COUNTER_KEY: InjectionKey<Ref<number>> = Symbol('counter')

export function provideCounter(initial = 0) {
  const count = ref(initial)
  provide(COUNTER_KEY, count)
  return count
}

export function useCounter() {
  const count = inject(COUNTER_KEY)
  // Early return over silently reading `undefined`.
  if (!count) {
    throw new Error('useCounter() must be used inside a component that called provideCounter()')
  }
  return count
}
