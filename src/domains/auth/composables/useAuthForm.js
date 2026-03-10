import { ref, computed } from 'vue'
import { useAuthStore } from '@/domains/auth/stores/useAuthStore'

export const useAuthForm = () => {
  const authStore = useAuthStore()
  const form = ref({
    email: 'admin@erp.com',
    password: '123456'
  })
  const errorMessage = ref('')

  const submit = async () => {
    errorMessage.value = ''
    try {
      await authStore.login(form.value)
      await navigateTo('/dashboard')
    } catch (error) {
      errorMessage.value = error.message || 'No fue posible iniciar sesión.'
    }
  }

  return {
    form,
    errorMessage,
    isLoading: computed(() => authStore.status === 'loading'),
    submit
  }
}
