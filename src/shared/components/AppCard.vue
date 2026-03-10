<template>
  <section class="app-card">
    <header v-if="$slots.title" class="app-card__header">
      <slot name="title" />
    </header>
    <div class="app-card__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.app-card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  padding: 1.5rem;
}

.app-card__header {
  font-weight: 600;
  margin-bottom: 1rem;
}
</style>
