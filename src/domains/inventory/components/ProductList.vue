<script setup>
import { ref, computed } from 'vue'
import AppCard from '@/shared/components/AppCard.vue'
import AppButton from '@/shared/components/AppButton.vue'
import AppModal from '@/shared/components/AppModal.vue'
import AppTable from '@/shared/components/AppTable.vue'
import { usePagination } from '@/shared/composables/usePagination'
import { useCurrencyFormat } from '@/shared/composables/useCurrencyFormat'
import ProductForm from '@/domains/inventory/components/ProductForm.vue'

const props = defineProps({
  products: {
    type: Array,
    default: () => []
  },
  loading: Boolean
})

const emit = defineEmits(['create'])

const modalOpen = ref(false)
const { formatCurrency } = useCurrencyFormat()

const tableHeaders = [
  { key: 'nombre', label: 'Producto' },
  { key: 'sku', label: 'SKU' },
  { key: 'categoria', label: 'Categoría' },
  { key: 'stock', label: 'Stock' },
  { key: 'precio', label: 'Precio' }
]

const { paginatedItems, currentPage, totalPages, nextPage, prevPage } = usePagination(
  computed(() => props.products),
  7
)

const handleCreate = async (payload) => {
  await emit('create', payload)
  modalOpen.value = false
}
</script>

<template>
  <AppCard>
    <template #title>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h3 style="margin:0;">Inventario</h3>
          <p style="margin:0; color:#94a3b8;">
            {{ props.products.length }} productos registrados
            <span v-if="props.loading">· Cargando...</span>
          </p>
        </div>
        <AppButton @click="modalOpen = true">Agregar producto</AppButton>
      </div>
    </template>

    <AppTable :headers="tableHeaders" :rows="paginatedItems" :loading="props.loading">
      <template #cell-precio="{ row }">
        {{ formatCurrency(row.precio) }}
      </template>
      <template #cell-stock="{ row }">
        <span :style="{ color: row.stock <= row.stockMinimo ? '#dc2626' : '#0f172a', fontWeight: 600 }">
          {{ row.stock }}
        </span>
      </template>
    </AppTable>

    <footer style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:1rem;">
      <AppButton variant="ghost" @click="prevPage" :disabled="currentPage === 1">Anterior</AppButton>
      <span>Página {{ currentPage }} / {{ totalPages }}</span>
      <AppButton variant="ghost" @click="nextPage" :disabled="currentPage === totalPages">Siguiente</AppButton>
    </footer>
  </AppCard>

  <AppModal v-model="modalOpen" title="Nuevo producto">
    <ProductForm @submit="handleCreate" />
  </AppModal>
</template>
