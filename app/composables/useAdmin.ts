import type {
  Aide, AideCreate, AideEtapeCreate, AideEtapePatch, AidePatch, AideEtapes,
  Category, CategoryWrite, Contact, ContactCreate, ContactPatch,
  FaqComment, PageAide, PageFaqComment, PageReport, PageTextContent, PageUser,
  Report, TextContent, TextContentCreate, TextContentPatch, User, UserAdminPatch,
} from '~/types/types'

/**
 * Appels API du back-office. Toutes les écritures sont réservées par l'API à un
 * administrateur du même IUT : l'interface ne fait que refléter ces droits.
 * Les catégories existent pour 3 ressources : contenus, contacts, aides.
 */
export type CategoryKind = 'contenus' | 'contacts' | 'aides'

const CATEGORY_ROUTES: Record<CategoryKind, { list: (idIut: number) => string, item: (id: number) => string }> = {
  contenus: { list: idIut => `/api/categories?idIut=${idIut}`, item: id => `/api/categories/${id}` },
  contacts: { list: idIut => `/api/iuts/${idIut}/contact-categories`, item: id => `/api/contact-categories/${id}` },
  aides: { list: idIut => `/api/iuts/${idIut}/aid-categories`, item: id => `/api/aid-categories/${id}` },
}

export function useAdmin() {
  const api = useApi()
  const { user } = useAuth()

  /** IUT de l'administrateur connecté (toutes les données en dépendent). */
  const idIut = computed(() => user.value?.idIut ?? null)
  const requireIut = () => {
    if (!idIut.value) throw new Error('Administrateur sans IUT')
    return idIut.value
  }

  // Comptes étudiants de l'IUT
  const comptes = {
    list: (query: { page?: number, pageSize?: number, q?: string, anneeEtude?: number }) =>
      api<PageUser>('/api/admin/users', { query }),
    update: (id: number, body: UserAdminPatch) => api<User>(`/api/admin/users/${id}`, { method: 'PATCH', body }),
    remove: (id: number) => api(`/api/admin/users/${id}`, { method: 'DELETE' }),
  }

  // Catégories (contenus, contacts, aides)
  const categories = {
    list: (kind: CategoryKind) => api<Category[]>(CATEGORY_ROUTES[kind].list(requireIut())),
    create: (kind: CategoryKind, body: CategoryWrite) =>
      kind === 'contenus'
        ? api<Category>('/api/categories', { method: 'POST', body })
        : api<Category>(CATEGORY_ROUTES[kind].list(requireIut()), { method: 'POST', body }),
    update: (kind: CategoryKind, id: number, body: CategoryWrite) =>
      api<Category>(CATEGORY_ROUTES[kind].item(id), { method: 'PATCH', body }),
    remove: (kind: CategoryKind, id: number) => api(CATEGORY_ROUTES[kind].item(id), { method: 'DELETE' }),
  }

  // Contacts de l'IUT
  const contacts = {
    list: () => api<Contact[]>(`/api/iuts/${requireIut()}/contacts`),
    create: (body: ContactCreate) => api<Contact>(`/api/iuts/${requireIut()}/contacts`, { method: 'POST', body }),
    update: (id: number, body: ContactPatch) => api<Contact>(`/api/contacts/${id}`, { method: 'PATCH', body }),
    remove: (id: number) => api(`/api/contacts/${id}`, { method: 'DELETE' }),
  }

  // Contenus textuels (fiches, livret, check-lists)
  const contenus = {
    list: (query: { idCategorie?: number, q?: string, page?: number, pageSize?: number } = {}) =>
      api<PageTextContent>('/api/contenus', { query: { idIut: requireIut(), pageSize: 100, ...query } }),
    get: (id: number) => api<TextContent>(`/api/contenus/${id}`),
    create: (body: TextContentCreate) => api<TextContent>('/api/contenus', { method: 'POST', body }),
    update: (id: number, body: TextContentPatch) => api<TextContent>(`/api/contenus/${id}`, { method: 'PATCH', body }),
    remove: (id: number) => api(`/api/contenus/${id}`, { method: 'DELETE' }),
  }

  // Aides du simulateur et leurs étapes
  const aides = {
    list: (query: { q?: string, idCategorie?: number } = {}) =>
      api<PageAide>('/api/aides', { query: { idIut: requireIut(), pageSize: 100, ...query } }),
    create: (body: AideCreate) => api<Aide>('/api/aides', { method: 'POST', body }),
    update: (id: number, body: AidePatch) => api<Aide>(`/api/aides/${id}`, { method: 'PATCH', body }),
    remove: (id: number) => api(`/api/aides/${id}`, { method: 'DELETE' }),
    addEtape: (idAide: number, body: AideEtapeCreate) =>
      api<AideEtapes>(`/api/aides/${idAide}/etapes`, { method: 'POST', body }),
    updateEtape: (id: number, body: AideEtapePatch) => api<AideEtapes>(`/api/etapes-aides/${id}`, { method: 'PATCH', body }),
    removeEtape: (id: number) => api(`/api/etapes-aides/${id}`, { method: 'DELETE' }),
  }

  // Demandes reçues : signalements (IUT de l'admin) et questions FAQ
  const signalements = {
    list: (page = 1) => api<PageReport>('/api/admin/signalements', { query: { page, pageSize: 100 } }),
    setStatut: (id: number, statut: boolean) =>
      api<Report>(`/api/admin/signalements/${id}`, { method: 'PATCH', body: { statut } }),
  }
  const questions = {
    list: (page = 1) => api<PageFaqComment>('/api/commentaires', { query: { page, pageSize: 100 } }),
    reponses: (id: number) => api<PageFaqComment>(`/api/commentaires/${id}/reponses`, { query: { pageSize: 100 } }),
    repondre: (id: number, text: string) =>
      api<FaqComment>('/api/commentaires', { method: 'POST', body: { text, commentaireParent: id } }),
    remove: (id: number) => api(`/api/commentaires/${id}`, { method: 'DELETE' }),
  }

  return { idIut, comptes, categories, contacts, contenus, aides, signalements, questions }
}
