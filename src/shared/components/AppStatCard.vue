<script setup>
import { useCurrencyFormat } from '@/shared/composables/useCurrencyFormat'

const props = defineProps({
  title: String,
  value: [Number, String],
  subtext: String,
  currency: Boolean
})

const { formatCurrency } = useCurrencyFormat()
</script>

<template>
  <div class="stat-card">
    <p class="stat-card__title">{{ props.title }}</p>
    <strong class="stat-card__value">
      {{ props.currency ? formatCurrency(props.value || 0) : props.value }}
    </strong>
    <p v-if="props.subtext" class="stat-card__subtext">{{ props.subtext }}</p>
  </div>
</template>

<style scoped>
.stat-card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.stat-card__title {
  margin: 0;
  color: #64748b;
  font-size: 0.9rem;
}

.stat-card__value {
  font-size: 1.6rem;
}

.stat-card__subtext {
  margin: 0;
  color: #94a3b8;
}
</style>
