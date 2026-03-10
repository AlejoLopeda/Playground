<script setup>
import AppCard from '@/shared/components/AppCard.vue'
import AppEmptyState from '@/shared/components/AppEmptyState.vue'

const props = defineProps({
  customer: Object
})
</script>

<template>
  <AppCard>
    <template #title>
      <h3 style="margin:0;">Detalle</h3>
    </template>

    <div v-if="props.customer">
      <p><strong>Nombre:</strong> {{ props.customer.nombre }}</p>
      <p><strong>Correo:</strong> {{ props.customer.correo }}</p>
      <p><strong>Teléfono:</strong> {{ props.customer.telefono }}</p>
      <p><strong>Ciudad:</strong> {{ props.customer.ciudad }}</p>
      <p><strong>Tipo:</strong> {{ props.customer.tipo }}</p>
    </div>

    <AppEmptyState v-else title="Selecciona un cliente" message="Haz clic en un registro para ver su detalle." />
  </AppCard>
</template>
