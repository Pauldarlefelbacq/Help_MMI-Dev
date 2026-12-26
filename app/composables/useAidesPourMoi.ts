/** Aides des thèmes désignés par les réponses du simulateur. */
export function useAidesPourMoi() {
  const { user } = useAuth()
  const { iuts, liste, categories } = useAides()
  const { reponses, effacer } = useSimulateur()

  const { data, status } = useAsyncData(
    'aides-pour-moi',
    async () => {
      const idIut = user.value?.idIut ?? (await iuts()).items[0]?.id
      if (!idIut) return { aides: [], categories: [] }
      const [cats, aides] = await Promise.all([categories(idIut), liste({ idIut })])
      return { aides: aides.items, categories: cats }
    },
    { default: () => ({ aides: [], categories: [] }) },
  )

  const aides = computed(() => {
    const themes = themesDesReponses(reponses.value)
    const ids = new Set(data.value.categories.filter(c => themes.some(t => estDuTheme(c.label, t))).map(c => c.id))
    return data.value.aides.filter(a => ids.has(a.idCategorie))
  })

  const themeDe = (idCategorie: number) => themeDeCategorie(data.value.categories.find(c => c.id === idCategorie)?.label)

  return { aides, themeDe, status, effacer }
}
