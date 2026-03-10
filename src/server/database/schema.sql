-- Esquema base para ERP Administrativo
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  empresa TEXT,
  correo TEXT UNIQUE NOT NULL,
  telefono TEXT,
  ciudad TEXT,
  tipo TEXT DEFAULT 'Empresa',
  total_comprado NUMERIC(14,2) DEFAULT 0,
  ultima_compra TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  descripcion TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  categoria_id UUID REFERENCES categories(id),
  stock INTEGER NOT NULL DEFAULT 0,
  stock_minimo INTEGER NOT NULL DEFAULT 0,
  precio NUMERIC(14,2) NOT NULL,
  estado TEXT DEFAULT 'Disponible',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  consecutivo TEXT NOT NULL,
  cliente_id UUID REFERENCES customers(id),
  total NUMERIC(14,2) NOT NULL,
  estado TEXT NOT NULL DEFAULT 'Pendiente',
  fecha TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sale_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sale_id UUID REFERENCES sales(id) ON DELETE CASCADE,
  producto_id UUID REFERENCES products(id),
  cantidad INTEGER NOT NULL,
  precio NUMERIC(14,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proveedor TEXT NOT NULL,
  total NUMERIC(14,2) NOT NULL,
  estado TEXT DEFAULT 'Pendiente',
  fecha TIMESTAMPTZ NOT NULL DEFAULT now()
);
