import { defineStore } from 'pinia'
import { inventoryService } from '@/domains/inventory/services/inventoryService'

export const useInventoryStore = defineStore('inventory', {
  state: () => ({
    products: [],
    status: 'idle'
  }),
  getters: {
    lowStock: (state) => state.products.filter((item) => item.stock <= item.stockMinimo)
  },
  actions: {
    async loadProducts() {
      this.status = 'loading'
      try {
        this.products = await inventoryService.getProducts()
        this.status = 'success'
      } catch (error) {
        console.error(error)
        this.status = 'error'
      }
    },
    async addProduct(payload) {
      const created = await inventoryService.createProduct(payload)
      this.products.unshift(created)
    }
  }
})
