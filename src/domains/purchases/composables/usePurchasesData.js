import { ref } from 'vue'
import { purchasesService } from '@/domains/purchases/services/purchasesService'

export const usePurchasesData = () => {
  const purchases = ref([])
  const status = ref('idle')

  const load = async () => {
    status.value = 'loading'
    purchases.value = await purchasesService.getPurchases()
    status.value = 'success'
  }

  return { purchases, status, load }
}
