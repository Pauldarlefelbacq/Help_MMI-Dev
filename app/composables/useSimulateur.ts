/** Réponses du simulateur, gardées dans le localStorage de l'appareil. */
export function useSimulateur() {
  const reponses = useState('simulateur', reponsesVides)

  onMounted(() => {
    const sauvegarde = localStorage.getItem('simulateur')
    if (sauvegarde) reponses.value = { ...reponsesVides(), ...JSON.parse(sauvegarde) }
    watch(reponses, valeur => localStorage.setItem('simulateur', JSON.stringify(valeur)), { deep: true })
  })

  function effacer() {
    reponses.value = reponsesVides()
  }

  return { reponses, effacer }
}
