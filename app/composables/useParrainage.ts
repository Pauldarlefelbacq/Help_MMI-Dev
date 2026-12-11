import type { Sponsorship, SponsorshipAccept, SponsorshipCreate } from '~/types/types'

/**
 * Profil public d'un parrain, tel que prévu par la maquette.
 * ⚠️ L'API ne fournit pas encore de route pour lister les parrains : `parrains` reste vide
 * et les écrans affichent un état vide. Brancher ici la future route (ex. GET /api/parrains).
 */
export interface Parrain {
  id: number
  prenom: string
  nom: string
  anneeEtude: 2 | 3
  specialite: string | null
  disponible: boolean
  matieres: string[]
  presentation: string | null
}

export const MATIERES_PARRAINAGE = ['Dév web', 'Design', 'Com & UX', 'Motion & vidéo']

/** Règles du contrat : le filleul est en BUT 1, le parrain en BUT 2 ou 3. */
export const peutDemanderParrain = (anneeEtude: number) => anneeEtude === 1
export const peutEtreParrain = (anneeEtude: number) => anneeEtude === 2 || anneeEtude === 3

export function useParrainage() {
  const api = useApi()
  const parrains = useState<Parrain[]>('parrains', () => [])

  /** Demandes où l'utilisateur est filleul ou parrain. */
  const fetchMesParrainages = () => api<Sponsorship[]>('/api/me/parrainages')

  /** Le filleul (BUT 1) envoie une demande à un parrain. */
  const demander = (idUserParrain: number) =>
    api<Sponsorship>('/api/parrainages', { method: 'POST', body: { idUserParrain } satisfies SponsorshipCreate })

  /** Seul le parrain concerné peut accepter. */
  const accepter = (id: number) =>
    api<Sponsorship>(`/api/parrainages/${id}`, { method: 'PATCH', body: { isAccepted: true } satisfies SponsorshipAccept })

  return { parrains, fetchMesParrainages, demander, accepter }
}
