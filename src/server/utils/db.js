import { Pool } from 'pg'

let pool

export const useDb = () => {
  if (pool) {
    return pool
  }

  const config = useRuntimeConfig()

  if (!config.databaseUrl) {
    throw new Error('NUXT_DATABASE_URL no está configurada en el entorno.')
  }

  pool = new Pool({
    connectionString: config.databaseUrl,
    ssl: { rejectUnauthorized: false }
  })

  pool.on('error', (error) => {
    console.error('[db] error en el pool', error)
  })

  return pool
}
