export const customerTypes = ['Empresa', 'Frecuente', 'Ocasional']

export const contactChannels = ['WhatsApp', 'Llamada', 'Correo', 'Visita', 'Instagram']

export const customerStatuses = ['Activo', 'Prospecto', 'Inactivo']

export const buildCustomerPayload = (form) => ({
  nombre: form.nombre,
  empresa: form.empresa,
  correo: form.correo,
  telefono: form.telefono,
  ciudad: form.ciudad,
  tipo: form.tipo || 'Empresa',
  documento: form.documento || '',
  medio: form.medio || 'WhatsApp',
  notas: form.notas || '',
  estado: form.estado || 'Activo',
  ventas: form.ventas || 0,
  totalComprado: 0,
  ultimaCompra: new Date().toISOString().slice(0, 10)
})
