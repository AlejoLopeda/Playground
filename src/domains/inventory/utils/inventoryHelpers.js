export const inventoryCategories = ['Tecnología', 'Oficina', 'Accesorios']

export const buildProductPayload = (form) => ({
  nombre: form.nombre,
  sku: form.sku,
  categoria: form.categoria,
  stock: Number(form.stock) || 0,
  stockMinimo: Number(form.stockMinimo) || 0,
  precio: Number(form.precio) || 0,
  estado: 'Disponible'
})
