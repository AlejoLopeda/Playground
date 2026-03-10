<script setup>
import AppCard from '@/shared/components/AppCard.vue'
import AppTable from '@/shared/components/AppTable.vue'
import { useCurrencyFormat } from '@/shared/composables/useCurrencyFormat'

const props = defineProps({
  purchases: {
    type: Array,
    default: () => []
  }
})

const { formatCurrency } = useCurrencyFormat()

const headers = [
  { key: 'id', label: 'ID Compra' },
  { key: 'proveedor', label: 'Proveedor' },
  { key: 'fecha', label: 'Fecha' },
  { key: 'total', label: 'Total' },
  { key: 'estado', label: 'Estado' }
]
</script>

<template>
  <AppCard>
    <template #title>
      <div>
        <h3 style="margin:0;">Compras recientes</h3>
        <p style="margin:0; color:#94a3b8;">{{ props.purchases.length }} registros</p>
      </div>
    </template>

    <AppTable :headers="headers" :rows="props.purchases">
      <template #cell-total="{ row }">
        {{ formatCurrency(row.total) }}
      </template>
    </AppTable>
  </AppCard>
</template>
