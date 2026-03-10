import { computed } from 'vue'
import { useSalesStore } from '@/domains/sales/stores/useSalesStore'
import { useFilters } from '@/shared/composables/useFilters'

export const useSalesFilters = () => {
  const salesStore = useSalesStore()

  const { filters, filteredItems, setFilter } = useFilters(
    computed(() => salesStore.sales),
    {
      estado: '',
      fecha: ''
    },
    (sale, activeFilters) => {
      const statusMatch = activeFilters.estado ? sale.estado === activeFilters.estado : true
      const dateMatch = activeFilters.fecha ? sale.fecha === activeFilters.fecha : true
      return statusMatch && dateMatch
    }
  )

  return {
    filters,
    filteredSales: filteredItems,
    setFilter
  }
}
