<script setup>
import AppStatCard from '@/shared/components/AppStatCard.vue'

const props = defineProps({
  metrics: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="grid grid--two">
    <AppStatCard
      title="Ventas del mes"
      :value="props.metrics.totalVentasMes"
      currency
      :subtext="`Variación ${props.metrics.variacionVentas}% vs mes anterior`"
    />
    <AppStatCard
      title="Clientes activos"
      :value="props.metrics.totalClientesActivos"
      :subtext="`+${props.metrics.nuevosClientes} este mes`"
    />
  </div>
</template>
