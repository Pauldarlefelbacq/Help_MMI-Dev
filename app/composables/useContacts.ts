import type { Category, Contact, PageIut } from '~/types/types'

/** Lecture publique des contacts et de leurs catégories (routes publiques de l'API). */
export function useContacts() {
  const api = useApi()

  const iuts = () => api<PageIut>('/api/iuts', { query: { pageSize: 100 } })
  const parIut = (idIut: number) => api<Contact[]>(`/api/iuts/${idIut}/contacts`)
  const categories = (idIut: number) => api<Category[]>(`/api/iuts/${idIut}/contact-categories`)

  /**
   * L'API n'a pas de route GET /api/contacts/{id} : on cherche d'abord dans l'IUT
   * de l'étudiant·e, puis dans les autres IUT.
   */
  async function trouver(id: number, idIutPrefere: number | null) {
    const ordre = (await iuts()).items
      .sort((a, b) => Number(b.id === idIutPrefere) - Number(a.id === idIutPrefere))
    for (const iut of ordre) {
      const contact = (await parIut(iut.id)).find(c => c.id === id)
      if (contact) return { contact, iut, categories: await categories(iut.id) }
    }
    return null
  }

  return { iuts, parIut, categories, trouver }
}

/** Téléphone : l'API le stocke en entier, on remet le 0 initial et on groupe par 2. */
export function formatTelephone(tel: number | null) {
  if (tel === null) return null
  const digits = String(tel).padStart(10, '0')
  return { affiche: digits.replace(/(\d{2})(?=\d)/g, '$1 '), lien: `tel:${digits}` }
}
