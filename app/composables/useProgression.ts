/**
 * Liste de clés cochées (chapitres lus, étapes faites). L'API ne la stocke pas :
 * elle reste sur l'appareil, dans le localStorage.
 */
export function useProgression(nom: string) {
  const cles = useState<string[]>(`progression-${nom}`, () => [])

  onMounted(() => {
    cles.value = JSON.parse(localStorage.getItem(`progression-${nom}`) ?? '[]')
  })

  const estFait = (cle: string) => cles.value.includes(cle)

  function marquer(cle: string, fait: boolean) {
    cles.value = fait ? [...new Set([...cles.value, cle])] : cles.value.filter(c => c !== cle)
    localStorage.setItem(`progression-${nom}`, JSON.stringify(cles.value))
  }

  return { estFait, marquer }
}
