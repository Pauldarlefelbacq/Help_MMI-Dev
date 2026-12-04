import type { RegisterRequest, User } from '~/types/types'

// Listes partagées entre l'inscription et le profil.

export const ANNEES: { value: RegisterRequest['anneeEtude'], label: string, description: string }[] = [
  { value: 1, label: 'BUT 1', description: 'S1–S2' },
  { value: 2, label: 'BUT 2', description: 'S3–S4' },
  { value: 3, label: 'BUT 3', description: 'S5–S6' },
]

export const SPECIALITES = [
  { value: 'Création numérique', description: 'Design graphique, motion, 3D et audiovisuel.' },
  { value: 'Développement web & dispositifs interactifs', description: 'Sites, applications et expériences interactives.' },
  { value: 'Stratégie de com & design d’expérience', description: 'Expérience utilisateur et communication digitale.' },
]

export const SITUATIONS = [
  'Boursier·e',
  'Alternant·e',
  'Étudiant·e international·e',
  'En situation de handicap',
  'Je travaille à côté',
  'Je vis seul·e',
]

export const BESOINS = [
  { value: 'logement', label: 'Trouver ou payer un logement', icon: '/icons/besoins/logement.svg' },
  { value: 'finances', label: 'Financer mes études', icon: '/icons/besoins/finances.svg' },
  { value: 'sante', label: 'Me soigner', icon: '/icons/besoins/sante.svg' },
  { value: 'stress', label: 'Gérer mon stress', icon: '/icons/besoins/stress.svg' },
  { value: 'deplacement', label: 'Me déplacer', icon: '/icons/besoins/deplacement.svg' },
  { value: 'stage', label: 'Stage ou alternance', icon: '/icons/besoins/stage.svg' },
  { value: 'campus', label: 'M’intégrer au campus', icon: '/icons/besoins/campus.svg' },
  { value: 'urgence', label: 'J’ai une urgence', icon: '/icons/besoins/urgence.svg' },
]

export const ENGAGEMENTS = [
  'Jamais vendues ni partagées à des fins commerciales',
  'Hébergées dans l’Union européenne',
  'Tes préférences s’effacent en un clic depuis ton profil',
]

/** « BUT 2 », ou null si l'année n'est pas renseignée (-1 / 0). */
export function anneeLabel(annee: User['anneeEtude']): string | null {
  return ANNEES.find(a => a.value === annee)?.label ?? null
}

/** Initiales pour l'avatar : « Test Claude » → « TC ». */
export function initiales(user: Pick<User, 'prenom' | 'nom'>): string {
  return `${user.prenom.trim().charAt(0)}${user.nom.trim().charAt(0)}`.toUpperCase()
}
