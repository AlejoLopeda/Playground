<script setup>
import { onMounted, ref } from 'vue'
import PurchaseList from '@/domains/purchases/components/PurchaseList.vue'
import { purchasesService } from '@/domains/purchases/services/purchasesService'

const purchases = ref([])
const status = ref('idle')

const loadPurchases = async () => {
  status.value = 'loading'
  purchases.value = await purchasesService.getPurchases()
  status.value = 'success'
}

onMounted(loadPurchases)
</script>

<template>
  <section class="grid" style="gap:1.5rem;">
    <header>
      <h1 style="margin:0;">Compras</h1>
      <p style="color:#94a3b8; margin:0;">Seguimiento de órdenes a proveedores</p>
    </header>

    <PurchaseList :purchases="purchases" />

    <p v-if="status === 'loading'" style="color:#94a3b8;">Sincronizando compras...</p>
  </section>
</template>
