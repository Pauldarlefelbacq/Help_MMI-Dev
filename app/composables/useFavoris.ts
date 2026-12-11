import type { PageTextContent } from '~/types/types'

/** Favoris de l'utilisateur connecté (contenus textuels). PUT / DELETE sont idempotents. */
export function useFavoris() {
  const api = useApi()

  const fetchFavoris = (page = 1, pageSize = 50) =>
    api<PageTextContent>('/api/me/favoris', { query: { page, pageSize } })

  const ajouter = (idContenu: number) => api(`/api/contenus/${idContenu}/favori`, { method: 'PUT' })
  const retirer = (idContenu: number) => api(`/api/contenus/${idContenu}/favori`, { method: 'DELETE' })

  return { fetchFavoris, ajouter, retirer }
}
