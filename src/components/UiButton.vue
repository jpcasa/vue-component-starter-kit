<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    variant?: 'primary' | 'secondary'
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    type: 'button',
  },
)
</script>

<template>
  <button class="ui-button" :class="`ui-button--${variant}`" :type="type">
    {{ label }}
  </button>
</template>

<style scoped>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 760;
  line-height: 1;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

.ui-button:hover {
  transform: translateY(-1px);
}

.ui-button:focus-visible {
  outline: 3px solid rgba(99, 91, 255, 0.35);
  outline-offset: 3px;
}

.ui-button--primary {
  color: #fff;
  background: #0a2540;
  box-shadow: 0 10px 24px rgba(10, 37, 64, 0.24);
}

.ui-button--primary:hover {
  background: #1d3551;
}

.ui-button--secondary {
  color: #0a2540;
  background: #eef3f8;
}

.ui-button--secondary:hover {
  background: #e1e9f2;
}
</style>
