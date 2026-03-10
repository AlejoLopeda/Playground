<script setup>
import AppFormField from '@/shared/components/AppFormField.vue'
import AppButton from '@/shared/components/AppButton.vue'
import { useAuthForm } from '@/domains/auth/composables/useAuthForm'

const { form, submit, errorMessage, isLoading } = useAuthForm()
</script>

<template>
  <form @submit.prevent="submit" class="auth-form">
    <div style="text-align:center; margin-bottom:1.5rem;">
      <h2 style="margin:0;">Bienvenido</h2>
      <p style="margin:0; color:#94a3b8;">Ingresa para continuar</p>
    </div>

    <AppFormField
      label="Correo"
      type="email"
      v-model="form.email"
      required
    />

    <AppFormField
      label="Contraseña"
      type="password"
      v-model="form.password"
      required
    />

    <p v-if="errorMessage" style="color:#dc2626; font-size:0.9rem;">{{ errorMessage }}</p>

    <AppButton :disabled="isLoading" :class="{ 'is-disabled': isLoading }" block type="submit">
      {{ isLoading ? 'Ingresando...' : 'Ingresar' }}
    </AppButton>
  </form>
</template>

<style scoped>
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.is-disabled {
  opacity: 0.6;
}
</style>
