import { purchasesRepository } from '@/domains/purchases/repositories/purchasesRepository'

export const purchasesService = {
  getPurchases() {
    return purchasesRepository.fetchAll()
  }
}
