/**
 * Préférences de l'étudiant·e qui n'existent pas dans l'API :
 * consentements, situation, besoins et réglages d'accessibilité.
 * Elles restent sur l'appareil (« Reste sur ton téléphone » dans la maquette),
 * le plugin preferences.client.ts les charge, les sauvegarde et les applique.
 */
export type Police = 'lexend' | 'systeme' | 'opendyslexic'

export interface Preferences {
  // Confidentialité
  aidesPersonnalisees: boolean
  notifications: boolean
  statistiques: boolean
  situation: string[]
  besoins: string[]
  // Accessibilité & lecture : chaque booléen dit si l'app doit s'adapter
  lectureFacilitee: boolean
  contrasteRenforce: boolean
  lectureVoixHaute: boolean
  reduireAnimations: boolean
  /** Taille du texte en pourcentage (100 = taille normale) */
  tailleTexte: number
  police: Police
}

export function defaultPreferences(): Preferences {
  return {
    aidesPersonnalisees: true,
    notifications: true,
    statistiques: false,
    situation: [],
    besoins: [],
    lectureFacilitee: false,
    contrasteRenforce: false,
    lectureVoixHaute: false,
    reduireAnimations: false,
    tailleTexte: 100,
    police: 'lexend',
  }
}

export function usePreferences() {
  return useState<Preferences>('preferences', defaultPreferences)
}

// Laisser en dernier : le scanner d'auto-imports de Nuxt ignore l'export qui suit cet objet.
/** Bornes du curseur « Taille du texte » (en %) */
export const TAILLE_TEXTE = { min: 90, max: 150, pas: 10 }
