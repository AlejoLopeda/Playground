<script setup>
import { reactive } from 'vue'
import AppFormField from '@/shared/components/AppFormField.vue'
import AppButton from '@/shared/components/AppButton.vue'
import { inventoryCategories, buildProductPayload } from '@/domains/inventory/utils/inventoryHelpers'

const emit = defineEmits(['submit'])

const form = reactive({
  nombre: '',
  sku: '',
  categoria: inventoryCategories[0],
  stock: 0,
  stockMinimo: 5,
  precio: 0
})

const handleSubmit = () => {
  emit('submit', buildProductPayload(form))
}
</script>

<template>
  <form class="grid" style="gap:1rem;" @submit.prevent="handleSubmit">
    <AppFormField label="Nombre" v-model="form.nombre" required />
    <AppFormField label="SKU" v-model="form.sku" required />
    <AppFormField
      label="Categoría"
      type="select"
      v-model="form.categoria"
      :options="inventoryCategories.map((category) => ({ label: category, value: category }))"
    />
    <AppFormField label="Stock" type="number" v-model="form.stock" required />
    <AppFormField label="Stock mínimo" type="number" v-model="form.stockMinimo" required />
    <AppFormField label="Precio" type="number" v-model="form.precio" required />

    <div style="grid-column: span 2; display:flex; justify-content:flex-end; gap:0.75rem;">
      <AppButton type="submit">Guardar producto</AppButton>
    </div>
  </form>
</template>
