import type { Category, PageAide, PageIut } from '~/types/types'

interface FiltresAides {
  idIut: number
  idCategorie?: number
  q?: string
}

/** Lecture publique des aides et de leurs catégories. */
export function useAides() {
  const api = useApi()

  const iuts = () => api<PageIut>('/api/iuts', { query: { pageSize: 100 } })
  const liste = (filtres: FiltresAides) => api<PageAide>('/api/aides', { query: { ...filtres, pageSize: 100 } })
  const categories = (idIut: number) => api<Category[]>(`/api/iuts/${idIut}/aid-categories`)

  return { iuts, liste, categories }
}
