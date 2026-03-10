<script setup>
import { computed } from 'vue'

const props = defineProps({
  customers: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['edit', 'delete'])

const statusClasses = {
  Activo: 'status-chip status-chip--success',
  Prospecto: 'status-chip status-chip--warning',
  Inactivo: 'status-chip status-chip--muted'
}

const rows = computed(() =>
  (props.customers || []).map((customer) => ({
    ...customer,
    documento: customer.documento || '—',
    medio: customer.medio || 'Sin medio',
    notas: customer.notas || 'Sin notas',
    estado: customer.estado || 'Activo',
    ventas: customer.ventas ?? 0
  }))
)

const resolveStatusClass = (estado) => statusClasses[estado] || statusClasses.Inactivo
</script>

<template>
  <div class="customer-table-wrapper">
    <table class="customer-table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Contacto</th>
          <th>Notas</th>
          <th>Ventas</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="customer in rows" :key="customer.id">
          <td>
            <p class="customer-name">{{ customer.nombre }}</p>
            <p class="customer-meta">CC: {{ customer.documento }}</p>
          </td>
          <td>
            <p class="customer-contact">{{ customer.telefono || 'Sin teléfono' }}</p>
            <div class="customer-tags">
              <span class="badge">{{ customer.medio }}</span>
              <span :class="resolveStatusClass(customer.estado)">{{ customer.estado }}</span>
            </div>
          </td>
          <td>
            <p class="customer-note">{{ customer.notas }}</p>
          </td>
          <td>
            <button class="customer-sales" type="button">
              <span class="material-symbols-outlined" style="font-size:18px;">play_arrow</span>
              {{ customer.ventas }} ventas
            </button>
          </td>
          <td>
            <div class="customer-actions">
              <button class="btn-ghost" type="button" @click="emit('edit', customer)">Editar</button>
              <button class="btn-danger" type="button" @click="emit('delete', customer)">Eliminar</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
