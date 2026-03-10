<script setup>
const props = defineProps({
  modelValue: Boolean,
  title: String,
  hideHeader: {
    type: Boolean,
    default: false
  },
  width: {
    type: String,
    default: '520px'
  }
})

const emit = defineEmits(['update:modelValue'])

const close = () => emit('update:modelValue', false)
</script>

<template>
  <Teleport to="body">
    <div v-if="props.modelValue" class="app-modal">
      <div class="app-modal__backdrop" @click="close" />
      <div class="app-modal__content" :style="{ maxWidth: props.width }">
        <header v-if="!props.hideHeader" class="app-modal__header">
          <h3>{{ props.title }}</h3>
          <button @click="close" aria-label="Cerrar">&times;</button>
        </header>
        <div class="app-modal__body">
          <button
            v-if="props.hideHeader"
            class="app-modal__close"
            type="button"
            @click="close"
            aria-label="Cerrar"
          >
            &times;
          </button>
          <slot />
        </div>
        <footer v-if="$slots.actions" class="app-modal__footer">
          <slot name="actions" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.app-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
}

.app-modal__backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
}

.app-modal__content {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  border-radius: var(--radius-base);
  padding: 1.5rem;
  width: calc(100% - 2rem);
  max-height: 90vh;
  overflow-y: auto;
}

.app-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.app-modal__header button {
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
}

.app-modal__close {
  border: none;
  background: transparent;
  font-size: 1.4rem;
  position: absolute;
  top: 12px;
  right: 12px;
  cursor: pointer;
}

.app-modal__footer {
  margin-top: 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
</style>
