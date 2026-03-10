import { useDb } from '@/server/utils/db'

export const customersRepository = {
  async findAll() {
    const pool = useDb()
    const result = await pool.query(
      'SELECT id, nombre, empresa, correo, telefono, ciudad, tipo, total_comprado, ultima_compra FROM customers ORDER BY created_at DESC LIMIT 50'
    )
    return result.rows
  },
  async create(payload) {
    const pool = useDb()
    const result = await pool.query(
      `INSERT INTO customers (nombre, empresa, correo, telefono, ciudad, tipo)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [payload.nombre, payload.empresa, payload.correo, payload.telefono, payload.ciudad, payload.tipo]
    )
    return result.rows[0]
  }
}
