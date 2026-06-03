<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="toolbar">
    <div>
      <h3>{{ title }}</h3>
      <p v-if="description">{{ description }}</p>
    </div>
    <div class="actions">
      <slot name="actions" />
    </div>
  </section>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 18px;
  align-items: end;
  justify-content: space-between;
  padding: 18px;
  border: 1px solid #e7edf4;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 12px 36px rgba(50, 50, 93, 0.1), 0 4px 12px rgba(15, 23, 42, 0.06);
}

h3,
p {
  margin: 0;
}

h3 {
  color: #0a2540;
  font-size: 1.1rem;
}

p {
  margin-top: 4px;
  color: #687385;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: end;
  justify-content: flex-end;
}

@media (max-width: 780px) {
  .toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .actions {
    justify-content: stretch;
  }
}
</style>
