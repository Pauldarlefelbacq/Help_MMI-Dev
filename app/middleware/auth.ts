// Middleware nommé : à ajouter aux pages réservées aux utilisateurs connectés.
// definePageMeta({ middleware: 'auth' })
export default defineNuxtRouteMiddleware(async (to) => {
  const { isLoggedIn, fetchMe } = useAuth()

  if (!isLoggedIn.value) await fetchMe()

  if (!isLoggedIn.value) {
    return navigateTo({ path: '/auth/login', query: { redirect: to.fullPath } })
  }
})
