<script setup>
import AppEmptyState from '@/shared/components/AppEmptyState.vue'

const props = defineProps({
  headers: {
    type: Array,
    default: () => []
  },
  rows: {
    type: Array,
    default: () => []
  },
  rowKey: {
    type: String,
    default: 'id'
  },
  loading: Boolean,
  emptyMessage: {
    type: String,
    default: 'No hay datos disponibles.'
  },
  clickableRows: Boolean
})

const emit = defineEmits(['row:click'])

const handleClick = (row) => {
  if (props.clickableRows) {
    emit('row:click', row)
  }
}
</script>

<template>
  <div class="table-responsive">
    <div v-if="props.loading" class="app-table__loading">Cargando información...</div>
    <table v-else-if="props.rows.length" class="app-table">
      <thead>
        <tr>
          <th v-for="header in props.headers" :key="header.key">
            {{ header.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in props.rows"
          :key="row[props.rowKey]"
          @click="handleClick(row)"
        >
          <td v-for="header in props.headers" :key="header.key">
            <slot :name="`cell-${header.key}`" :row="row">
              {{ row[header.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-else>
      <AppEmptyState :message="props.emptyMessage" />
    </div>
  </div>
</template>

<style scoped>
.app-table {
  width: 100%;
  border-collapse: collapse;
}

.app-table th,
.app-table td {
  padding: 0.85rem 1rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.app-table tbody tr:hover {
  background: rgba(37, 99, 235, 0.05);
  cursor: pointer;
}

.app-table th {
  font-size: 0.85rem;
  text-transform: uppercase;
  color: #94a3b8;
}

.app-table__loading {
  padding: 1rem;
  text-align: center;
  color: #94a3b8;
}
</style>
