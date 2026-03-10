<script setup>
import { onMounted } from 'vue'
import ProductFilters from '@/domains/inventory/components/ProductFilters.vue'
import ProductList from '@/domains/inventory/components/ProductList.vue'
import { useInventoryStore } from '@/domains/inventory/stores/useInventoryStore'
import { useInventoryFilters } from '@/domains/inventory/composables/useInventoryFilters'

const inventoryStore = useInventoryStore()
const { filters, filteredProducts, setFilter, resetFilters } = useInventoryFilters()

onMounted(() => {
  if (!inventoryStore.products.length) {
    inventoryStore.loadProducts()
  }
})

const handleUpdateFilter = ({ key, value }) => setFilter(key, value)
const handleCreate = async (payload) => {
  await inventoryStore.addProduct(payload)
}
</script>

<template>
  <section>
    <header style="margin-bottom:1.5rem;">
      <h1 style="margin:0;">Inventario</h1>
      <p style="color:#94a3b8; margin:0;">Administra tus productos y existencias</p>
    </header>

    <ProductFilters
      :filters="filters"
      @update="handleUpdateFilter"
      @reset="resetFilters"
    />

    <ProductList
      :products="filteredProducts"
      :loading="inventoryStore.status === 'loading'"
      @create="handleCreate"
    />
  </section>
</template>
