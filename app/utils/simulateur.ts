import type { ThemeSlug } from './themes'

/** Réponses au simulateur : elles restent sur l'appareil. */
export interface ReponsesSimulateur {
  situation: string
  logement: string
  preoccupations: string[]
  boursier: string
  ressources: number
}

export function reponsesVides(): ReponsesSimulateur {
  return { situation: '', logement: '', preoccupations: [], boursier: '', ressources: 650 }
}

export const SITUATIONS_SIMULATEUR = [
  { value: 'initiale', label: 'Étudiant·e en formation initiale', description: 'Cours à temps plein' },
  { value: 'alternance', label: 'En alternance', description: 'Contrat d’apprentissage ou de pro' },
  { value: 'salarie', label: 'Étudiant·e salarié·e', description: 'Je travaille à côté de mes études' },
  { value: 'reprise', label: 'En reprise d’études', description: 'Après une pause ou un emploi' },
]

export const LOGEMENTS = [
  { value: 'parents', label: 'Chez mes parents', description: 'Ou chez un proche' },
  { value: 'seul', label: 'En location, seul·e', description: 'Studio, T1, chambre…' },
  { value: 'colocation', label: 'En colocation', description: 'Avec un bail commun ou individuel' },
  { value: 'crous', label: 'En résidence CROUS', description: 'Ou résidence étudiante privée' },
  { value: 'instable', label: 'Je n’ai pas de logement stable', description: 'On te propose des solutions d’urgence' },
]

export const PREOCCUPATIONS: { value: ThemeSlug, label: string }[] = [
  { value: 'logement', label: 'Payer mon loyer' },
  { value: 'argent', label: 'Boucler mes fins de mois' },
  { value: 'sante', label: 'Me soigner, ma mutuelle' },
  { value: 'bien-etre', label: 'Mon moral, mon stress' },
  { value: 'mobilite', label: 'Mes trajets' },
  { value: 'orientation', label: 'Trouver un stage ou une alternance' },
]

export const BOURSIER = [
  { value: 'oui', label: 'Oui' },
  { value: 'non', label: 'Non' },
  { value: 'en-cours', label: 'En cours' },
  { value: 'inconnu', label: 'Pas sûr·e' },
]

/**
 * L'API n'a pas de critères d'éligibilité : les réponses désignent seulement
 * les thèmes dans lesquels chercher des aides.
 */
export function themesDesReponses(r: ReponsesSimulateur): ThemeSlug[] {
  const themes = new Set(r.preoccupations as ThemeSlug[])
  if (r.logement && r.logement !== 'parents') themes.add('logement')
  if (r.boursier && r.boursier !== 'non') themes.add('argent')
  if (r.situation === 'alternance') themes.add('orientation')
  return [...themes]
}
