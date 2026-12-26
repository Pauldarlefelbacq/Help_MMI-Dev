import type { Category, PageTextContent, TextContent } from '~/types/types'

/**
 * Le livret et les check-lists sont des contenus texte de l'IUT, rangés par catégorie
 * (voir « Fiches & livret » dans le back-office) : 1re ligne = titre, le reste = texte.
 */
export function useLivret() {
  const api = useApi()
  const { user } = useAuth()
  const { iuts } = useContacts()

  /** Contenus publiés des catégories dont le nom contient `motCle`, dans l'ordre de création. */
  async function contenus(motCle: string): Promise<TextContent[]> {
    const idIut = user.value?.idIut ?? (await iuts()).items[0]?.id
    if (!idIut) return []
    const categories = await api<Category[]>('/api/categories', { query: { idIut } })
    const pages = await Promise.all(
      categories
        .filter(c => c.label.toLowerCase().includes(motCle))
        .map(c => api<PageTextContent>('/api/contenus', { query: { idIut, idCategorie: c.id, pageSize: 100 } })),
    )
    return pages.flatMap(p => p.items).filter(c => !c.isDraft).sort((a, b) => a.id - b.id)
  }

  return {
    chapitres: () => useAsyncData('livret', () => contenus('livret'), { default: () => [] }),
    checklists: () => useAsyncData('checklists', () => contenus('check'), { default: () => [] }),
    conseils: () => useAsyncData('conseils', () => contenus('conseil'), { default: () => [] }),
  }
}
