import { computed } from 'vue'
import { useInventoryStore } from '@/domains/inventory/stores/useInventoryStore'
import { useFilters } from '@/shared/composables/useFilters'

export const useInventoryFilters = () => {
  const inventoryStore = useInventoryStore()

  const { filters, filteredItems, setFilter, resetFilters } = useFilters(
    computed(() => inventoryStore.products),
    {
      search: '',
      categoria: '',
      estado: ''
    },
    (product, activeFilters) => {
      const searchMatch = product.nombre.toLowerCase().includes((activeFilters.search || '').toLowerCase())
      const categoryMatch = activeFilters.categoria ? product.categoria === activeFilters.categoria : true
      const statusMatch = activeFilters.estado ? product.estado === activeFilters.estado : true
      return searchMatch && categoryMatch && statusMatch
    }
  )

  return {
    filters,
    filteredProducts: filteredItems,
    setFilter,
    resetFilters
  }
}
