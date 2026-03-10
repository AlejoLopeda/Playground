<script setup>
import AppCard from '@/shared/components/AppCard.vue'

const props = defineProps({
  purchases: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <AppCard>
    <template #title>
      <h3 style="margin:0;">Compras recientes</h3>
    </template>
    <ul style="list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0.85rem;">
      <li v-for="purchase in props.purchases" :key="purchase.id" style="display:flex; justify-content:space-between;">
        <div>
          <strong>{{ purchase.proveedor }}</strong>
          <p style="margin:0; color:#94a3b8;">{{ purchase.id }} · {{ purchase.fecha }}</p>
        </div>
        <span>{{ purchase.estado }}</span>
      </li>
    </ul>
  </AppCard>
</template>
