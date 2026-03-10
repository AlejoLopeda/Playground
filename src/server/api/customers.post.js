import { customersRepository } from '@/server/repositories/customersRepository'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body?.nombre || !body?.correo) {
    throw createError({ statusCode: 400, statusMessage: 'Nombre y correo son obligatorios' })
  }
  const created = await customersRepository.create(body)
  return { data: created }
})
