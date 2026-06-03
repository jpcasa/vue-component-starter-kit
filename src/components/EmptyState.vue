<script setup lang="ts">
import UiButton from './UiButton.vue'

defineProps<{
  title: string
  description: string
  actionLabel?: string
}>()
</script>

<template>
  <div class="empty-state">
    <div class="empty-icon" aria-hidden="true">
      <span></span>
    </div>
    <h4>{{ title }}</h4>
    <p>{{ description }}</p>
    <UiButton v-if="actionLabel" :label="actionLabel" variant="secondary" />
  </div>
</template>

<style scoped>
.empty-state {
  display: grid;
  justify-items: start;
  gap: 10px;
  padding: 16px;
  border: 1px dashed #cbd7e5;
  border-radius: 12px;
  background: #f8fbff;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #635bff, #00d4ff);
}

.empty-icon span {
  width: 16px;
  height: 16px;
  border-radius: 5px;
  background: #fff;
}

h4,
p {
  margin: 0;
}

h4 {
  color: #0a2540;
}

p {
  color: #687385;
  font-size: 0.9rem;
}
</style>
