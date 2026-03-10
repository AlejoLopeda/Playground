<script setup>
import AppCard from '@/shared/components/AppCard.vue'
import { useCurrencyFormat } from '@/shared/composables/useCurrencyFormat'

const props = defineProps({
  sales: {
    type: Array,
    default: () => []
  }
})

const { formatCurrency } = useCurrencyFormat()
</script>

<template>
  <AppCard>
    <template #title>
      <h3 style="margin:0;">Ventas recientes</h3>
    </template>

    <ul style="list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0.85rem;">
      <li v-for="sale in props.sales" :key="sale.id" style="display:flex; justify-content:space-between;">
        <div>
          <strong>{{ sale.id }}</strong>
          <p style="margin:0; color:#94a3b8;">{{ sale.fecha }} · {{ sale.estado }}</p>
        </div>
        <span>{{ formatCurrency(sale.total) }}</span>
      </li>
    </ul>
  </AppCard>
</template>
