// Toute l'application demande un compte, sauf les écrans « Démarrage » et la connexion du back-office.
const PUBLIC_PATHS = ['/auth', '/admin/connexion']

export default defineNuxtRouteMiddleware(async (to) => {
  if (PUBLIC_PATHS.some(path => to.path === path || to.path.startsWith(`${path}/`))) return

  const { isLoggedIn, fetchMe } = useAuth()
  if (!isLoggedIn.value) await fetchMe()
  if (isLoggedIn.value) return

  // Première visite : écran de bienvenue. Sinon, connexion puis retour sur la page demandée.
  if (to.path === '/') return navigateTo('/auth/bienvenue')
  return navigateTo({ path: '/auth/login', query: { redirect: to.fullPath } })
})
