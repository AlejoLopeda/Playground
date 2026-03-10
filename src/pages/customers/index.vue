<script setup>
import { ref, onMounted, computed } from 'vue'
import CustomerList from '@/domains/customers/components/CustomerList.vue'
import CustomerModal from '@/domains/customers/components/CustomerModal.vue'
import { useCustomersStore } from '@/domains/customers/stores/useCustomersStore'

const customersStore = useCustomersStore()
const search = ref('')
const isModalOpen = ref(false)

onMounted(() => {
  if (!customersStore.customers.length) {
    customersStore.loadCustomers()
  }
})

const filteredCustomers = computed(() => {
  const query = search.value.toLowerCase()
  if (!query) return customersStore.customers
  return customersStore.customers.filter((customer) => {
    const haystack = `${customer.nombre} ${customer.documento || ''} ${customer.telefono || ''} ${customer.medio || ''}`.toLowerCase()
    return haystack.includes(query)
  })
})

const handleCreate = async (payload) => {
  await customersStore.addCustomer(payload)
}

const handleEdit = (customer) => {
  console.info('Editar cliente', customer)
}

const handleDelete = (customer) => {
  console.info('Eliminar cliente', customer)
}
</script>

<template>
  <section class="customer-page">
    <div class="customer-hero">
      <div class="customer-hero__title">
        <p style="text-transform:uppercase; letter-spacing:0.08em; color:var(--color-muted); margin:0;">Clientes</p>
        <h1>Gestión centralizada</h1>
        <p>Consulta, crea o edita tus clientes desde un solo panel.</p>
      </div>
      <div class="customer-hero__actions">
        <div class="customer-search">
          <span class="material-symbols-outlined">search</span>
          <input v-model="search" type="search" placeholder="Buscar..." />
        </div>
        <button class="primary-button" type="button" @click="isModalOpen = true">
          <span class="material-symbols-outlined">add</span>
          Crear Cliente
        </button>
      </div>
    </div>

    <div class="customer-table-card">
      <div class="customer-table-header">
        <div>
          <h2>Lista de clientes</h2>
          <p>Edita o elimina clientes existentes.</p>
        </div>
        <span class="customer-table-meta">
          {{ customersStore.status === 'loading' ? 'Cargando...' : `Cargados: ${filteredCustomers.length}` }}
        </span>
      </div>

      <CustomerList
        :customers="filteredCustomers"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </section>

  <CustomerModal v-model="isModalOpen" @submit="handleCreate" />
</template>
