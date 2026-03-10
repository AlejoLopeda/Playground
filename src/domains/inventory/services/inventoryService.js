import { inventoryRepository } from '@/domains/inventory/repositories/inventoryRepository'

export const inventoryService = {
  getProducts() {
    return inventoryRepository.fetchAll()
  },
  createProduct(data) {
    return inventoryRepository.add(data)
  }
}
