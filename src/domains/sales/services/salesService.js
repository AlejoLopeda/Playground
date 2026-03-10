import { salesRepository } from '@/domains/sales/repositories/salesRepository'

export const salesService = {
  getSales() {
    return salesRepository.fetchAll()
  }
}
