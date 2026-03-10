import { authRepository } from '@/domains/auth/repositories/authRepository'

export const authService = {
  login(payload) {
    return authRepository.login(payload)
  }
}
