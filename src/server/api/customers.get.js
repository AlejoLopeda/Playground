import { customersRepository } from '@/server/repositories/customersRepository'

export default defineEventHandler(async () => {
  const customers = await customersRepository.findAll()
  return { data: customers }
})
