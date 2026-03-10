import { ref, onMounted } from 'vue'
import { dashboardService } from '@/domains/dashboard/services/dashboardService'

export const useDashboardSummary = () => {
  const metrics = ref(null)
  const status = ref('idle')

  const load = async () => {
    status.value = 'loading'
    metrics.value = await dashboardService.getSnapshot()
    status.value = 'success'
  }

  onMounted(load)

  return { metrics, status, load }
}
