import { mockSales, mockCustomers } from '@/shared/utils/mockData'
import { simulateRequest } from '@/shared/services/mockApi'

let sales = [...mockSales]

export const salesRepository = {
  async fetchAll() {
    const data = sales.map((sale) => ({
      ...sale,
      cliente: mockCustomers.find((customer) => customer.id === sale.clienteId)
    }))
    return simulateRequest(data)
  }
}
