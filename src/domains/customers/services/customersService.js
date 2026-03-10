import { customersRepository } from '@/domains/customers/repositories/customersRepository'

export const customersService = {
  getCustomers() {
    return customersRepository.fetchAll()
  },
  createCustomer(payload) {
    return customersRepository.add(payload)
  }
}
