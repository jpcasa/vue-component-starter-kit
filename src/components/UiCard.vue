<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <article class="ui-card">
    <header>
      <h3>{{ title }}</h3>
      <p v-if="subtitle">{{ subtitle }}</p>
    </header>
    <slot />
  </article>
</template>

<style scoped>
.ui-card {
  position: relative;
  display: grid;
  gap: 18px;
  min-width: 0;
  padding: 22px;
  border: 1px solid #e7edf4;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 48px rgba(50, 50, 93, 0.12), 0 6px 18px rgba(15, 23, 42, 0.07);
  backdrop-filter: blur(12px);
}

header {
  display: grid;
  gap: 4px;
}

h3 {
  margin: 0;
  color: #0a2540;
  font-size: 1rem;
  line-height: 1.2;
}

p {
  margin: 0;
  color: #687385;
  font-size: 0.9rem;
}
</style>
