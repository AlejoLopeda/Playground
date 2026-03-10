import { mockCustomers } from '@/shared/utils/mockData'
import { simulateRequest } from '@/shared/services/mockApi'

const withDefaults = (customer) => ({
  documento: '',
  medio: 'WhatsApp',
  notas: '',
  estado: 'Activo',
  ventas: 0,
  totalComprado: 0,
  ultimaCompra: new Date().toISOString().slice(0, 10),
  ...customer
})

let customers = mockCustomers.map((customer) => withDefaults(customer))

export const customersRepository = {
  async fetchAll() {
    return simulateRequest(customers)
  },
  async add(customer) {
    const newCustomer = withDefaults({
      ...customer,
      id: Date.now()
    })
    customers = [newCustomer, ...customers]
    return simulateRequest(newCustomer)
  }
}
