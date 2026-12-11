/**
 * Client API partagé. Les chemins restent en `/api/...` (proxy Nuxt vers l'API).
 * Côté serveur, useRequestFetch transmet le cookie de session `sid` de la requête entrante.
 */
export function useApi() {
  const baseFetch = import.meta.server ? useRequestFetch() : $fetch

  return baseFetch.create({
    credentials: 'include',
    headers: { Accept: 'application/json' },
  })
}
