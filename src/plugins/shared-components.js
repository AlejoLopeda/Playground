import AppButton from '@/shared/components/AppButton.vue'
import AppCard from '@/shared/components/AppCard.vue'
import AppStatCard from '@/shared/components/AppStatCard.vue'
import AppTable from '@/shared/components/AppTable.vue'
import AppFormField from '@/shared/components/AppFormField.vue'
import AppModal from '@/shared/components/AppModal.vue'
import AppEmptyState from '@/shared/components/AppEmptyState.vue'

export default defineNuxtPlugin((nuxtApp) => {
  const components = {
    AppButton,
    AppCard,
    AppStatCard,
    AppTable,
    AppFormField,
    AppModal,
    AppEmptyState
  }

  Object.entries(components).forEach(([name, component]) => {
    nuxtApp.vueApp.component(name, component)
  })
})
