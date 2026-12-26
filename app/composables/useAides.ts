import type { Aide, Category, Contact, PageAide, PageIut } from '~/types/types'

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
  const detail = (id: number) => api<Aide>(`/api/aides/${id}`)
  /** L'API n'a pas de route GET /api/contacts/{id} : on cherche dans les contacts de l'IUT de l'aide. */
  const contact = async (idIut: number, id: number) =>
    (await api<Contact[]>(`/api/iuts/${idIut}/contacts`)).find(c => c.id === id) ?? null

  return { iuts, liste, categories, detail, contact }
}
