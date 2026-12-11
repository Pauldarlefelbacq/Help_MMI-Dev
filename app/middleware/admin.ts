// Back-office réservé aux administrateurs rattachés à un IUT.
// Confort d'interface uniquement : l'API vérifie elle-même chaque droit (401 / 403 / 404).
// definePageMeta({ middleware: 'admin' })
export default defineNuxtRouteMiddleware(() => {
  const { user } = useAuth()
  if (!user.value?.isAdmin || !user.value.idIut) return navigateTo('/admin/connexion')
})
