<script setup lang="ts">
withDefaults(
  defineProps<{
    min?: string
  }>(),
  {
    min: '220px',
  },
)
</script>

<template>
  <div class="responsive-grid" :style="{ '--grid-min': min }">
    <slot />
  </div>
</template>

<style scoped>
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--grid-min)), 1fr));
  gap: 14px;
}
</style>
