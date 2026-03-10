import { ref, computed } from 'vue'
import { useCustomersStore } from '@/domains/customers/stores/useCustomersStore'

export const useCustomerSearch = () => {
  const customersStore = useCustomersStore()
  const query = ref('')
  const selectedCustomer = ref(null)

  const results = computed(() => {
    return customersStore.customers.filter((customer) =>
      customer.nombre.toLowerCase().includes(query.value.toLowerCase())
    )
  })

  const selectCustomer = (customer) => {
    selectedCustomer.value = customer
  }

  return {
    query,
    results,
    selectedCustomer,
    selectCustomer
  }
}
