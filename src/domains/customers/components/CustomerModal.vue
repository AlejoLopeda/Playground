<script setup>
import { reactive } from 'vue'
import AppModal from '@/shared/components/AppModal.vue'
import { buildCustomerPayload, contactChannels, customerStatuses, customerTypes } from '@/domains/customers/utils/customersHelpers'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue', 'submit'])

const defaultForm = () => ({
  nombre: '',
  documento: '',
  telefono: '+57 ',
  correo: '',
  medio: 'WhatsApp',
  notas: '',
  tipo: 'Empresa',
  estado: 'Activo',
  empresa: '',
  ciudad: ''
})

const form = reactive(defaultForm())

const close = () => emit('update:modelValue', false)

const resetForm = () => {
  Object.assign(form, defaultForm())
}

const handleSubmit = () => {
  emit('submit', buildCustomerPayload(form))
  resetForm()
  close()
}
</script>

<template>
  <AppModal
    :model-value="props.modelValue"
    hide-header
    width="640px"
    @update:modelValue="(val) => emit('update:modelValue', val)"
  >
    <div class="customer-modal">
      <div class="customer-modal__header">
        <div class="customer-modal__icon">
          <span class="material-symbols-outlined">person_add</span>
        </div>
        <div>
          <h2 style="margin:0;">Nuevo Cliente</h2>
          <p style="margin:2px 0 0; color:var(--color-muted); font-size:0.9rem;">Completa la información para el registro</p>
        </div>
      </div>

      <form @submit.prevent="handleSubmit">
        <div>
          <label>Nombre completo</label>
          <input v-model="form.nombre" type="text" placeholder="Ej. Carlos Alberto Ruiz" required />
        </div>

        <div class="modal-row">
          <div>
            <label>CC / Documento</label>
            <input v-model="form.documento" type="text" placeholder="1.000.000.000" />
          </div>
          <div>
            <label>Teléfono</label>
            <input v-model="form.telefono" type="tel" placeholder="+57 300 000 0000" />
          </div>
        </div>

        <div class="modal-row">
          <div>
            <label>Correo electrónico</label>
            <input v-model="form.correo" type="email" placeholder="cliente@email.com" />
          </div>
          <div>
            <label>Tipo</label>
            <select v-model="form.tipo">
              <option v-for="type in customerTypes" :key="type" :value="type">{{ type }}</option>
            </select>
          </div>
        </div>

        <div class="modal-row">
          <div>
            <label>Medio de contacto</label>
            <select v-model="form.medio">
              <option v-for="channel in contactChannels" :key="channel" :value="channel">{{ channel }}</option>
            </select>
          </div>
          <div>
            <label>Estado</label>
            <select v-model="form.estado">
              <option v-for="status in customerStatuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>
        </div>

        <div>
          <label>Notas internas</label>
          <textarea v-model="form.notas" rows="3" placeholder="Información relevante sobre el cliente..." />
        </div>

        <div class="customer-modal__footer">
          <button class="btn-link" type="button" @click="close">Cancelar</button>
          <button class="primary-button" type="submit">
            <span class="material-symbols-outlined" style="font-size:18px;">save</span>
            Guardar cliente
          </button>
        </div>
      </form>
    </div>
  </AppModal>
</template>
