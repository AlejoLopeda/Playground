import { dashboardMetrics } from '@/shared/utils/mockData'
import { simulateRequest } from '@/shared/services/mockApi'

export const dashboardRepository = {
  fetch() {
    return simulateRequest(dashboardMetrics)
  }
}
