import { simulateRequest } from '@/shared/services/mockApi'

const users = [
  {
    id: 1,
    nombre: 'Administrador General',
    correo: 'admin@erp.com',
    password: '123456',
    rol: 'Administrador'
  }
]

export const authRepository = {
  async login(credentials) {
    const { email, password } = credentials
    const user = users.find((item) => item.correo === email && item.password === password)

    if (!user) {
      throw new Error('Credenciales inválidas')
    }

    return simulateRequest({
      user: {
        id: user.id,
        name: user.nombre,
        email: user.correo,
        role: user.rol
      },
      token: 'mock-token-123'
    })
  }
}
