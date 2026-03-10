<script setup>
import AppFormField from '@/shared/components/AppFormField.vue'
import { salesStatuses } from '@/domains/sales/utils/salesHelpers'

const props = defineProps({
  filters: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const updateFilter = (key, value) => emit('update', { key, value })
</script>

<template>
  <div class="grid grid--two" style="margin-bottom:1.5rem;">
    <AppFormField
      label="Estado"
      type="select"
      :model-value="props.filters.estado"
      :options="[{ label: 'Todos', value: '' }, ...salesStatuses.map((status) => ({ label: status, value: status }))]"
      @update:model-value="(val) => updateFilter('estado', val)"
    />
    <AppFormField
      label="Fecha exacta"
      type="date"
      :model-value="props.filters.fecha"
      @update:model-value="(val) => updateFilter('fecha', val)"
    />
  </div>
</template>
