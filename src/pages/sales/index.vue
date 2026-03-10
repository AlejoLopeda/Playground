<script setup>
import { onMounted } from 'vue'
import SalesFilters from '@/domains/sales/components/SalesFilters.vue'
import SalesTable from '@/domains/sales/components/SalesTable.vue'
import { useSalesStore } from '@/domains/sales/stores/useSalesStore'
import { useSalesFilters } from '@/domains/sales/composables/useSalesFilters'

const salesStore = useSalesStore()
const { filters, filteredSales, setFilter } = useSalesFilters()

onMounted(() => {
  if (!salesStore.sales.length) {
    salesStore.loadSales()
  }
})

const handleUpdate = ({ key, value }) => setFilter(key, value)
</script>

<template>
  <section class="grid" style="gap:1.5rem;">
    <header>
      <h1 style="margin:0;">Ventas</h1>
      <p style="color:#94a3b8; margin:0;">Monitorea tus ventas recientes</p>
    </header>

    <SalesFilters :filters="filters" @update="handleUpdate" />

    <SalesTable :sales="filteredSales" />
  </section>
</template>
