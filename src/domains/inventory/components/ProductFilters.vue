<script setup>
import AppFormField from '@/shared/components/AppFormField.vue'
import AppButton from '@/shared/components/AppButton.vue'
import { inventoryCategories } from '@/domains/inventory/utils/inventoryHelpers'

const props = defineProps({
  filters: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'reset'])

const states = [
  { label: 'Todos', value: '' },
  { label: 'Disponible', value: 'Disponible' },
  { label: 'Bajo stock', value: 'Bajo stock' }
]

const updateFilter = (key, value) => emit('update', { key, value })

const categoryOptions = [
  { label: 'Todas', value: '' },
  ...inventoryCategories.map((category) => ({ label: category, value: category }))
]
</script>

<template>
  <div class="grid grid--two">
    <AppFormField
      label="Búsqueda"
      :model-value="props.filters.search"
      placeholder="Nombre o SKU"
      @update:model-value="(val) => updateFilter('search', val)"
    />

    <AppFormField
      label="Categoría"
      type="select"
      :model-value="props.filters.categoria"
      :options="categoryOptions"
      @update:model-value="(val) => updateFilter('categoria', val)"
    />

    <AppFormField
      label="Estado"
      type="select"
      :model-value="props.filters.estado"
      :options="states"
      @update:model-value="(val) => updateFilter('estado', val)"
    />

    <div style="display:flex; align-items:flex-end;">
      <AppButton variant="ghost" @click="() => emit('reset')">Limpiar filtros</AppButton>
    </div>
  </div>
</template>
