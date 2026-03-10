<script setup>
import { onMounted, computed, ref } from 'vue'
import { useDashboardSummary } from '@/domains/dashboard/composables/useDashboardSummary'
import { useInventoryStore } from '@/domains/inventory/stores/useInventoryStore'
import { useSalesStore } from '@/domains/sales/stores/useSalesStore'
import { useCustomersStore } from '@/domains/customers/stores/useCustomersStore'
import { useCurrencyFormat } from '@/shared/composables/useCurrencyFormat'

const inventoryStore = useInventoryStore()
const salesStore = useSalesStore()
const customersStore = useCustomersStore()
const { metrics, status } = useDashboardSummary()
const { formatCurrency } = useCurrencyFormat('es-CO', 'COP')

const monthlyPerformance = ref([
  { label: 'Ene', value: 0.4 },
  { label: 'Feb', value: 0.65 },
  { label: 'Mar', value: 0.85, highlight: true },
  { label: 'Abr', value: 0.55 },
  { label: 'May', value: 0.7 },
  { label: 'Jun', value: 0.95 }
])

const salesList = computed(() => salesStore.sales)
const lowStockProducts = computed(() => metrics.value?.productosBajoStock || inventoryStore.lowStock)
const recentSales = computed(() => metrics.value?.ventasRecientes || salesStore.sales.slice(0, 3))

const pendingOrders = computed(() => salesList.value.filter((sale) => sale.estado !== 'Pagada'))

const metricCards = computed(() => {
  const totalVentas = metrics.value?.totalVentasMes ?? salesStore.totalRevenue
  const clientesActivos = metrics.value?.totalClientesActivos ?? customersStore.totalCustomers
  const pedidosPendientes = metrics.value?.ventasRecientes?.length ?? pendingOrders.value.length
  const alertasStock = lowStockProducts.value.length

  return [
    {
      label: 'Ventas Totales',
      value: formatCurrency(totalVentas),
      iconBg: 'var(--color-primary-soft)',
      iconColor: 'var(--color-primary)',
      icon: 'trending_up',
      tag: `+${metrics.value?.variacionVentas ?? 0}%`,
      tagClass: 'tag-success'
    },
    {
      label: 'Clientes Activos',
      value: clientesActivos,
      iconBg: 'rgba(139, 92, 246, 0.15)',
      iconColor: '#7c3aed',
      icon: 'group',
      tag: 'Estable',
      tagClass: 'tag-neutral'
    },
    {
      label: 'Pedidos Pendientes',
      value: pedidosPendientes,
      iconBg: 'rgba(245, 158, 11, 0.15)',
      iconColor: 'var(--color-warning)',
      icon: 'pending_actions',
      tag: '+5%',
      tagClass: 'tag-success'
    },
    {
      label: 'Alertas de Stock',
      value: alertasStock,
      iconBg: 'rgba(244, 63, 94, 0.18)',
      iconColor: 'var(--color-danger)',
      icon: 'warning',
      tag: 'Crítico',
      tagClass: 'tag-danger'
    }
  ]
})

const latestSales = computed(() => salesList.value.slice(0, 5))

const formatDate = (value) => {
  if (!value) return '—'
  const parsed = new Date(value)
  if (Number.isNaN(parsed)) return value
  return new Intl.DateTimeFormat('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }).format(parsed)
}

const formatRelativeTime = (value) => {
  if (!value) return 'Sin fecha'
  const parsed = new Date(value)
  if (Number.isNaN(parsed)) return value
  const diffMinutes = Math.floor((Date.now() - parsed.getTime()) / 60000)
  if (diffMinutes < 60) return `Hace ${Math.max(diffMinutes, 1)} minutos`
  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `Hace ${diffHours} horas`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 30) return `Hace ${diffDays} días`
  const diffMonths = Math.floor(diffDays / 30)
  return `Hace ${diffMonths} meses`
}

const activities = computed(() => {
  const list = []
  const sale = recentSales.value[0]
  if (sale) {
    list.push({
      icon: 'shopping_cart',
      color: '#0d6cf21a',
      iconColor: '#0d6cf2',
      title: `Nuevo pedido ${sale.id}`,
      time: formatRelativeTime(sale.fecha)
    })
  }
  const customer = customersStore.customers[0]
  if (customer) {
    list.push({
      icon: 'person_add',
      color: '#34d3991a',
      iconColor: '#10b981',
      title: `Cliente registrado: ${customer.nombre}`,
      time: formatRelativeTime(customer.ultimaCompra)
    })
  }
  const product = lowStockProducts.value[0]
  if (product) {
    list.push({
      icon: 'inventory',
      color: '#f871711a',
      iconColor: '#ef4444',
      title: `Stock bajo: ${product.nombre}`,
      time: 'Hoy'
    })
  }
  const paidSale = salesList.value.find((item) => item.estado === 'Pagada')
  if (paidSale) {
    list.push({
      icon: 'description',
      color: '#fcd34d1a',
      iconColor: '#f59e0b',
      title: `Factura ${paidSale.id} pagada`,
      time: formatRelativeTime(paidSale.fecha)
    })
  }
  return list
})

const statusClasses = {
  Pagada: 'status-badge status-badge--success',
  Pendiente: 'status-badge status-badge--warning',
  Cancelada: 'status-badge status-badge--danger'
}

const statusText = (estado) => estado || '—'
const statusClassFor = (estado) => statusClasses[estado] || 'status-badge status-badge--warning'

onMounted(async () => {
  if (!inventoryStore.products.length) await inventoryStore.loadProducts()
  if (!salesList.value.length) await salesStore.loadSales()
  if (!customersStore.customers.length) await customersStore.loadCustomers()
})
</script>

<template>
  <section class="dashboard-header">
    <div>
      <h1>Resumen General</h1>
      <p>Bienvenido de nuevo. Aquí tienes el estado actual de tu empresa.</p>
    </div>
  </section>

  <div class="metrics-grid">
    <article
      v-for="card in metricCards"
      :key="card.label"
      class="metric-card"
    >
      <div class="metric-card__icon" :style="{ background: card.iconBg, color: card.iconColor }">
        <span class="material-symbols-outlined">{{ card.icon }}</span>
      </div>
      <div class="metric-card__label">{{ card.label }}</div>
      <div class="metric-card__value">{{ card.value }}</div>
      <span class="metric-card__tag" :class="card.tagClass">{{ card.tag }}</span>
    </article>
  </div>

  <div class="dashboard-grid">
    <div class="card-panel">
      <div class="panel-header">
        <h3>Rendimiento Mensual</h3>
        <select class="panel-select">
          <option>Últimos 6 meses</option>
          <option>Último año</option>
        </select>
      </div>
      <div class="chart-grid">
        <div class="chart-lines">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div
          v-for="bar in monthlyPerformance"
          :key="bar.label"
          class="chart-bar"
          :class="{ 'chart-bar--highlight': bar.highlight }"
          :style="{ height: `${bar.value * 100}%` }"
        >
          <label>{{ bar.label }}</label>
        </div>
      </div>
    </div>

    <div class="card-panel">
      <h3 style="margin-top:0;">Actividades Recientes</h3>
      <div v-if="status === 'loading'" class="activity-feed">
        <p>Cargando actividades...</p>
      </div>
      <div v-else class="activity-feed">
        <div v-for="activity in activities" :key="activity.title" class="activity-item">
          <div class="activity-icon" :style="{ background: activity.color, color: activity.iconColor }">
            <span class="material-symbols-outlined">{{ activity.icon }}</span>
          </div>
          <div class="activity-meta">
            <p>{{ activity.title }}</p>
            <span>{{ activity.time }}</span>
          </div>
        </div>
        <button class="history-button" type="button">Ver todo el historial</button>
      </div>
    </div>
  </div>

  <section class="table-card">
    <div class="table-card__header">
      <h3>Últimas Ventas</h3>
      <button class="history-button" type="button" style="width:auto; padding:8px 14px;">Descargar Reporte</button>
    </div>
    <div class="table-card__body">
      <table>
        <thead>
          <tr>
            <th>ID Pedido</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Total</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sale in latestSales" :key="sale.id">
            <td><strong>{{ sale.id }}</strong></td>
            <td>{{ sale.cliente?.nombre || 'Sin cliente' }}</td>
            <td>{{ formatDate(sale.fecha) }}</td>
            <td>{{ formatCurrency(sale.total) }}</td>
            <td>
              <span :class="statusClassFor(sale.estado)">{{ statusText(sale.estado) }}</span>
            </td>
            <td>
              <button class="table-action" type="button" aria-label="Ver acciones">
                <span class="material-symbols-outlined">more_vert</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
