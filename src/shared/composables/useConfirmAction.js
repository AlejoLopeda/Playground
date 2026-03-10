import { ref } from 'vue'

export const useConfirmAction = () => {
  const isConfirmOpen = ref(false)
  const confirmMessage = ref('¿Confirmas esta acción?')
  const pendingAction = ref(null)

  const requestConfirm = (message, action) => {
    confirmMessage.value = message || confirmMessage.value
    pendingAction.value = action
    isConfirmOpen.value = true
  }

  const confirm = () => {
    if (typeof pendingAction.value === 'function') {
      pendingAction.value()
    }
    close()
  }

  const close = () => {
    isConfirmOpen.value = false
    pendingAction.value = null
  }

  return {
    isConfirmOpen,
    confirmMessage,
    requestConfirm,
    confirm,
    close
  }
}
