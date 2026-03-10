import { defineStore } from 'pinia'
import { salesService } from '@/domains/sales/services/salesService'

export const useSalesStore = defineStore('sales', {
  state: () => ({
    sales: [],
    status: 'idle'
  }),
  getters: {
    totalRevenue: (state) => state.sales.reduce((acc, sale) => acc + sale.total, 0)
  },
  actions: {
    async loadSales() {
      this.status = 'loading'
      try {
        this.sales = await salesService.getSales()
        this.status = 'success'
      } catch (error) {
        console.error(error)
        this.status = 'error'
      }
    }
  }
})
