import { dashboardRepository } from '@/domains/dashboard/repositories/dashboardRepository'

export const dashboardService = {
  getSnapshot() {
    return dashboardRepository.fetch()
  }
}
