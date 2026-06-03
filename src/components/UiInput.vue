<script setup lang="ts">
defineProps<{
  label: string
  placeholder?: string
  helper?: string
}>()
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <input :placeholder="placeholder" />
    <small v-if="helper">{{ helper }}</small>
  </label>
</template>

<style scoped>
.field {
  display: grid;
  gap: 8px;
  min-width: 180px;
  color: #425466;
  font-size: 0.84rem;
  font-weight: 720;
}

input {
  width: 100%;
  min-height: 42px;
  border: 1px solid #d8e0ea;
  border-radius: 8px;
  padding: 0 12px;
  color: #0a2540;
  background: #fff;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

input:focus {
  border-color: #635bff;
  outline: 3px solid rgba(99, 91, 255, 0.16);
}

small {
  color: #687385;
  font-weight: 520;
}
</style>
