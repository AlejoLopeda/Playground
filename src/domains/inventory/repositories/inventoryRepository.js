import { mockProducts } from '@/shared/utils/mockData'
import { simulateRequest } from '@/shared/services/mockApi'

let products = [...mockProducts]

export const inventoryRepository = {
  async fetchAll() {
    return simulateRequest(products)
  },
  async add(product) {
    const newProduct = {
      ...product,
      id: products.length + 1,
      estado: product.stock <= product.stockMinimo ? 'Bajo stock' : 'Disponible'
    }
    products = [newProduct, ...products]
    return simulateRequest(newProduct)
  }
}
