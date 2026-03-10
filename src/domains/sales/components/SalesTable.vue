<script setup>
import { computed } from 'vue'
import AppCard from '@/shared/components/AppCard.vue'
import AppTable from '@/shared/components/AppTable.vue'
import { useCurrencyFormat } from '@/shared/composables/useCurrencyFormat'
import { saleColumns } from '@/domains/sales/utils/salesHelpers'

const props = defineProps({
  sales: {
    type: Array,
    default: () => []
  }
})

const { formatCurrency } = useCurrencyFormat()

const rows = computed(() =>
  props.sales.map((sale) => ({
    ...sale,
    cliente: sale.cliente?.nombre || 'Sin cliente'
  }))
)
</script>

<template>
  <AppCard>
    <template #title>
      <div style="display:flex; justify-content:space-between;">
        <div>
          <h3 style="margin:0;">Ventas</h3>
          <p style="margin:0; color:#94a3b8;">{{ props.sales.length }} movimientos</p>
        </div>
      </div>
    </template>

    <AppTable :headers="saleColumns" :rows="rows">
      <template #cell-total="{ row }">
        {{ formatCurrency(row.total) }}
      </template>
      <template #cell-estado="{ row }">
        <span :style="{ color: row.estado === 'Pagada' ? '#16a34a' : row.estado === 'Pendiente' ? '#f97316' : '#dc2626', fontWeight: 600 }">
          {{ row.estado }}
        </span>
      </template>
    </AppTable>
  </AppCard>
</template>
