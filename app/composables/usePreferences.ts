/**
 * Préférences de l'étudiant·e qui n'existent pas dans l'API :
 * consentements, situation, besoins et lecture facilitée.
 * Elles restent sur l'appareil (« Reste sur ton téléphone » dans la maquette),
 * le plugin preferences.client.ts les charge et les sauvegarde dans le localStorage.
 */
export interface Preferences {
  aidesPersonnalisees: boolean
  notifications: boolean
  statistiques: boolean
  situation: string[]
  besoins: string[]
  lectureFacilitee: boolean
}

export const defaultPreferences = (): Preferences => ({
  aidesPersonnalisees: true,
  notifications: true,
  statistiques: false,
  situation: [],
  besoins: [],
  lectureFacilitee: false,
})

export function usePreferences() {
  return useState<Preferences>('preferences', defaultPreferences)
}
