<script setup lang="ts">
defineProps<{
  label: string
  options: Array<{ label: string; value: string }>
}>()
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <select>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.field {
  display: grid;
  gap: 8px;
  min-width: 170px;
  color: #425466;
  font-size: 0.84rem;
  font-weight: 720;
}

select {
  min-height: 42px;
  border: 1px solid #d8e0ea;
  border-radius: 8px;
  padding: 0 34px 0 12px;
  color: #0a2540;
  background: #fff;
}

select:focus {
  border-color: #635bff;
  outline: 3px solid rgba(99, 91, 255, 0.16);
}
</style>
