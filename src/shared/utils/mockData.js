export const mockProducts = [
  {
    id: 1,
    nombre: 'Laptop Pro 14',
    sku: 'LP14-2025',
    categoria: 'Tecnología',
    stock: 12,
    stockMinimo: 8,
    precio: 5200000,
    estado: 'Disponible'
  },
  {
    id: 2,
    nombre: 'Silla Ergonómica Nova',
    sku: 'SILLA-NV',
    categoria: 'Oficina',
    stock: 4,
    stockMinimo: 6,
    precio: 890000,
    estado: 'Bajo stock'
  },
  {
    id: 3,
    nombre: 'Monitor 27" Infinity',
    sku: 'MON27-INF',
    categoria: 'Tecnología',
    stock: 18,
    stockMinimo: 10,
    precio: 1450000,
    estado: 'Disponible'
  },
  {
    id: 4,
    nombre: 'Escritorio Elevable Air',
    sku: 'DESK-AIR',
    categoria: 'Oficina',
    stock: 6,
    stockMinimo: 5,
    precio: 2100000,
    estado: 'Disponible'
  },
  {
    id: 5,
    nombre: 'Auriculares Focus ANC',
    sku: 'AUD-FOCUS',
    categoria: 'Accesorios',
    stock: 25,
    stockMinimo: 12,
    precio: 430000,
    estado: 'Disponible'
  },
  {
    id: 6,
    nombre: 'Dock USB-C Pro',
    sku: 'DOCK-PRO',
    categoria: 'Accesorios',
    stock: 3,
    stockMinimo: 5,
    precio: 360000,
    estado: 'Bajo stock'
  }
]

export const mockCustomers = [
  {
    id: 1,
    nombre: 'Laura Castillo',
    empresa: 'Nortech SAS',
    correo: 'laura@nortech.com',
    telefono: '+57 320 111 2030',
    ciudad: 'Bogotá',
    tipo: 'Empresa',
    documento: '1094221388',
    medio: 'WhatsApp',
    notas: 'Prefiere reuniones virtuales los lunes.',
    estado: 'Activo',
    ventas: 3,
    totalComprado: 12800000,
    ultimaCompra: '2026-02-28'
  },
  {
    id: 2,
    nombre: 'Carlos Peña',
    empresa: 'Independiente',
    correo: 'carlos.pena@email.com',
    telefono: '+57 300 987 1122',
    ciudad: 'Medellín',
    tipo: 'Frecuente',
    documento: '1110043158',
    medio: 'Llamada',
    notas: 'Solicita seguimiento mensual.',
    estado: 'Activo',
    ventas: 1,
    totalComprado: 3400000,
    ultimaCompra: '2026-03-02'
  },
  {
    id: 3,
    nombre: 'Retail Nova',
    empresa: 'Retail Nova',
    correo: 'compras@retailnova.co',
    telefono: '+57 601 450 3322',
    ciudad: 'Bogotá',
    tipo: 'Empresa',
    documento: '900457813',
    medio: 'Correo',
    notas: 'Solicitan propuestas trimestrales.',
    estado: 'Activo',
    ventas: 2,
    totalComprado: 21500000,
    ultimaCompra: '2026-02-25'
  },
  {
    id: 4,
    nombre: 'Mariana Ortiz',
    empresa: 'Independiente',
    correo: 'mariana.ortiz@email.com',
    telefono: '+57 312 554 9001',
    ciudad: 'Cali',
    tipo: 'Ocasional',
    documento: '10203040',
    medio: 'WhatsApp',
    notas: 'Interesada en licencias anuales.',
    estado: 'Prospecto',
    ventas: 0,
    totalComprado: 980000,
    ultimaCompra: '2026-01-19'
  },
  {
    id: 5,
    nombre: 'Blue Logistics',
    empresa: 'Blue Logistics',
    correo: 'contacto@bluelogistics.co',
    telefono: '+57 601 990 8899',
    ciudad: 'Barranquilla',
    tipo: 'Empresa',
    documento: '901234566',
    medio: 'Visita',
    notas: 'Seguimiento para ampliación de licencias.',
    estado: 'Activo',
    ventas: 4,
    totalComprado: 8700000,
    ultimaCompra: '2026-02-12'
  }
]

export const mockSales = [
  {
    id: 'VTA-1045',
    clienteId: 1,
    fecha: '2026-03-05',
    total: 8400000,
    estado: 'Pagada',
    items: [
      { productoId: 1, cantidad: 2, precio: 5200000 },
      { productoId: 5, cantidad: 4, precio: 430000 }
    ]
  },
  {
    id: 'VTA-1044',
    clienteId: 3,
    fecha: '2026-03-03',
    total: 12500000,
    estado: 'Pendiente',
    items: [{ productoId: 3, cantidad: 8, precio: 1450000 }]
  },
  {
    id: 'VTA-1043',
    clienteId: 2,
    fecha: '2026-02-28',
    total: 2100000,
    estado: 'Pagada',
    items: [{ productoId: 4, cantidad: 1, precio: 2100000 }]
  },
  {
    id: 'VTA-1042',
    clienteId: 5,
    fecha: '2026-02-26',
    total: 5400000,
    estado: 'Cancelada',
    items: [
      { productoId: 2, cantidad: 4, precio: 890000 },
      { productoId: 6, cantidad: 5, precio: 360000 }
    ]
  }
]

export const mockPurchases = [
  {
    id: 'CMP-332',
    proveedor: 'Tech Import',
    fecha: '2026-03-04',
    total: 6200000,
    estado: 'Recibida'
  },
  {
    id: 'CMP-331',
    proveedor: 'Escritorios Andes',
    fecha: '2026-03-01',
    total: 3150000,
    estado: 'En tránsito'
  },
  {
    id: 'CMP-330',
    proveedor: 'Smart Office',
    fecha: '2026-02-25',
    total: 2800000,
    estado: 'Pendiente'
  }
]

export const dashboardMetrics = {
  totalVentasMes: 38200000,
  variacionVentas: 12,
  totalClientesActivos: 58,
  nuevosClientes: 6,
  ventasRecientes: mockSales.slice(0, 3),
  comprasRecientes: mockPurchases,
  productosBajoStock: mockProducts.filter((product) => product.stock <= product.stockMinimo)
}
