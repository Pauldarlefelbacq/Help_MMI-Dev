import type { LoginRequest, RegisterRequest, User } from '~/types/types'

/** État d'authentification partagé, basé sur le cookie HTTP-only `sid`. */
export function useAuth() {
  const api = useApi()
  const user = useState<User | null>('auth-user', () => null)
  const isLoggedIn = computed(() => user.value !== null)

  async function login(body: LoginRequest) {
    user.value = await api<User>('/api/auth/login', { method: 'POST', body })
    return user.value
  }

  async function register(body: RegisterRequest) {
    return await api<User>('/api/auth/register', { method: 'POST', body })
  }

  async function fetchMe() {
    try {
      user.value = await api<User>('/api/auth/me')
    }
    catch {
      user.value = null
    }
    return user.value
  }

  async function logout() {
    await api('/api/auth/logout', { method: 'POST' })
    user.value = null
  }

  return { user, isLoggedIn, login, register, fetchMe, logout }
}
