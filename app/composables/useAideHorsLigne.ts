import type { Aide } from '~/types/types'

/** Copie sur l'appareil des fiches déjà consultées, pour les relire sans réseau. */
export function useAideHorsLigne() {
  const cle = (id: number) => `aide-${id}`

  function enregistrer(aide: Aide) {
    localStorage.setItem(cle(aide.id), JSON.stringify(aide))
  }

  function lire(id: number): Aide | null {
    const copie = localStorage.getItem(cle(id))
    return copie ? JSON.parse(copie) : null
  }

  return { enregistrer, lire }
}
