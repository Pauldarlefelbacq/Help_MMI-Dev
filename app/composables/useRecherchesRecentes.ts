/** Les 3 dernières recherches, gardées sur l'appareil. */
export function useRecherchesRecentes() {
  const cle = 'recherches-recentes'
  const recentes = useState<string[]>(cle, () => [])

  onMounted(() => {
    try { recentes.value = JSON.parse(localStorage.getItem(cle) ?? '[]') }
    catch { recentes.value = [] }
  })

  function enregistrer(liste: string[]) {
    recentes.value = liste
    localStorage.setItem(cle, JSON.stringify(liste))
  }

  const ajouter = (q: string) => {
    const avant: string[] = JSON.parse(localStorage.getItem(cle) ?? '[]')
    enregistrer([q, ...avant.filter(r => r !== q)].slice(0, 3))
  }
  const effacer = () => enregistrer([])

  return { recentes, ajouter, effacer }
}
