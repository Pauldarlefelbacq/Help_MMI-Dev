// Confort d'interface uniquement : l'API reste seule garante des droits administrateur.
// definePageMeta({ middleware: 'admin' })
export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth()
  if (!user.value?.isAdmin) return navigateTo('/admin/connexion')
})
