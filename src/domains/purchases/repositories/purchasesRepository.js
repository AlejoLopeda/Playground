import { mockPurchases } from '@/shared/utils/mockData'
import { simulateRequest } from '@/shared/services/mockApi'

export const purchasesRepository = {
  fetchAll() {
    return simulateRequest(mockPurchases)
  }
}
