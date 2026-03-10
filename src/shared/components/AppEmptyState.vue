<script setup>
const props = defineProps({
  title: {
    type: String,
    default: 'Sin resultados'
  },
  message: {
    type: String,
    default: 'No encontramos información que mostrar todavía.'
  }
})
</script>

<template>
  <div class="empty-state">
    <strong>{{ props.title }}</strong>
    <p>{{ props.message }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  padding: 2rem;
  text-align: center;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-base);
  color: #94a3b8;
}

.empty-state strong {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--color-text);
}

.empty-state p {
  margin: 0;
}
</style>
