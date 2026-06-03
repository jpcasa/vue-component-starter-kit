<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    value: string
    trend?: string
    tone?: 'positive' | 'neutral' | 'warning'
  }>(),
  {
    tone: 'neutral',
  },
)
</script>

<template>
  <article class="metric-tile">
    <span>{{ label }}</span>
    <strong>{{ value }}</strong>
    <small v-if="trend" :class="`tone-${tone}`">{{ trend }}</small>
  </article>
</template>

<style scoped>
.metric-tile {
  display: grid;
  gap: 8px;
  min-width: 0;
  padding: 16px;
  border: 1px solid #e7edf4;
  border-radius: 12px;
  background: #fff;
}

span {
  color: #687385;
  font-size: 0.78rem;
  font-weight: 760;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

strong {
  color: #0a2540;
  font-size: 1.45rem;
  line-height: 1;
}

small {
  font-weight: 760;
}

.tone-positive {
  color: #008060;
}

.tone-neutral {
  color: #635bff;
}

.tone-warning {
  color: #b45309;
}
</style>
