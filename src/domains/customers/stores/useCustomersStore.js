import { defineStore } from 'pinia'
import { customersService } from '@/domains/customers/services/customersService'

export const useCustomersStore = defineStore('customers', {
  state: () => ({
    customers: [],
    status: 'idle'
  }),
  getters: {
    totalCustomers: (state) => state.customers.length
  },
  actions: {
    async loadCustomers() {
      this.status = 'loading'
      try {
        this.customers = await customersService.getCustomers()
        this.status = 'success'
      } catch (error) {
        console.error(error)
        this.status = 'error'
      }
    },
    async addCustomer(payload) {
      const created = await customersService.createCustomer(payload)
      this.customers.unshift(created)
    }
  }
})
