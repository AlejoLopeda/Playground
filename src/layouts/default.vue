<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/domains/auth/stores/useAuthStore'

const authStore = useAuthStore()

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
  { label: 'Inventario', to: '/inventory', icon: 'inventory_2' },
  { label: 'Ventas', to: '/sales', icon: 'payments' },
  { label: 'Clientes', to: '/customers', icon: 'group' },
  { label: 'Compras', to: '/purchases', icon: 'shopping_cart' }
]

const userInitials = computed(() => {
  const name = authStore.user?.name || 'Carlos Méndez'
  const parts = name.split(' ')
  return parts.slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase()
})

const handleLogout = () => {
  authStore.logout()
  navigateTo('/login')
}
</script>

<template>
  <div class="erp-shell">
    <aside class="erp-sidebar">
      <div class="erp-sidebar__header">
        <div class="erp-logo-icon">
          <span class="material-symbols-outlined">rocket_launch</span>
        </div>
        <div class="erp-sidebar__brand">
          <h1>ERP Pro</h1>
          <p>Gestión Empresarial</p>
        </div>
      </div>

      <nav class="erp-nav">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="erp-nav-link"
        >
          <span class="material-symbols-outlined">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <div class="erp-sidebar__footer">
        <NuxtLink to="/dashboard" class="erp-nav-link">
          <span class="material-symbols-outlined">settings</span>
          <span>Configuración</span>
        </NuxtLink>
        <button class="erp-logout" type="button" @click="handleLogout">
          Cerrar sesión
        </button>
      </div>
    </aside>

    <div class="erp-content">
      <header class="erp-topbar">
        <div class="erp-search">
          <span class="material-symbols-outlined">search</span>
          <input type="search" placeholder="Buscar reportes, clientes, facturas..." />
        </div>
        <div class="erp-topbar__actions">
          <button class="icon-button" type="button">
            <span class="material-symbols-outlined">notifications</span>
          </button>
          <div class="erp-user">
            <div class="erp-user__meta">
              <p>{{ authStore.user?.name || 'Carlos Méndez' }}</p>
              <span>{{ authStore.user?.role || 'Administrador' }}</span>
            </div>
            <div class="erp-avatar">
              {{ userInitials }}
            </div>
          </div>
        </div>
      </header>

      <main class="erp-main">
        <slot />
      </main>
    </div>
  </div>
</template>
