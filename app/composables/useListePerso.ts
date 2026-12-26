/** Check-list créée par l'utilisateur, gardée sur l'appareil. */
export function useListePerso() {
  const etapes = useState<{ texte: string, fait: boolean }[]>('checklist-perso', () => [])

  onMounted(() => {
    try { etapes.value = JSON.parse(localStorage.getItem('checklist-perso') ?? '[]') }
    catch { etapes.value = [] }
  })

  const garder = () => localStorage.setItem('checklist-perso', JSON.stringify(etapes.value))

  function ajouter(texte: string) {
    const propre = texte.trim()
    if (!propre || etapes.value.some(e => e.texte === propre)) return
    etapes.value.push({ texte: propre, fait: false })
    garder()
  }

  function retirer(texte: string) {
    etapes.value = etapes.value.filter(e => e.texte !== texte)
    garder()
  }

  return { etapes, ajouter, retirer, garder }
}
