<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'primary'
  },
  block: Boolean,
  type: {
    type: String,
    default: 'button'
  }
})
</script>

<template>
  <button
    :type="props.type"
    :class="['app-button', `app-button--${props.variant}`, { 'app-button--block': props.block }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.app-button {
  border: none;
  border-radius: 10px;
  padding: 0.65rem 1.4rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}

.app-button--primary {
  background: var(--color-primary);
  color: #fff;
}

.app-button--primary:hover {
  background: var(--color-primary-hover);
}

.app-button--ghost {
  background: rgba(15, 23, 42, 0.1);
  color: #0f172a;
}

.app-button--block {
  width: 100%;
  display: inline-flex;
  justify-content: center;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
