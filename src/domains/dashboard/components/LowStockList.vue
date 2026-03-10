<script setup>
import AppCard from '@/shared/components/AppCard.vue'

const props = defineProps({
  products: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <AppCard>
    <template #title>
      <h3 style="margin:0;">Bajo stock</h3>
    </template>
    <ul style="list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem;">
      <li v-for="product in props.products" :key="product.id" style="display:flex; justify-content:space-between;">
        <span>{{ product.nombre }}</span>
        <strong style="color:#dc2626;">{{ product.stock }} uds</strong>
      </li>
      <li v-if="!props.products.length">
        <span style="color:#94a3b8;">Sin alertas</span>
      </li>
    </ul>
  </AppCard>
</template>
