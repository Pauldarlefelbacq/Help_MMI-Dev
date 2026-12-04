const STORAGE_KEY = 'helpmmi-preferences'

export default defineNuxtPlugin((nuxtApp) => {
  const preferences = usePreferences()

  // Chargement APRÈS l'hydratation complète (pages async incluses) : le serveur ne
  // connaît pas le localStorage, le premier rendu client doit être identique à son HTML.
  let loaded = false
  nuxtApp.hook('app:suspense:resolve', () => {
    if (loaded) return
    loaded = true

    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) preferences.value = { ...defaultPreferences(), ...JSON.parse(saved) }
    }
    catch {
      // Stockage indisponible (navigation privée…) : on garde les valeurs par défaut.
    }

    watch(preferences, (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      }
      catch {
        // Pas de sauvegarde possible, l'app reste utilisable.
      }
    }, { deep: true })

    // Accessibilité : chaque réglage active une classe sur <html> (styles dans main.css).
    watchEffect(() => {
      const p = preferences.value
      const html = document.documentElement
      html.classList.toggle('lecture-facilitee', p.lectureFacilitee)
      html.classList.toggle('contraste-renforce', p.contrasteRenforce)
      html.classList.toggle('reduire-animations', p.reduireAnimations)
      html.classList.toggle('police-systeme', p.police === 'systeme')
      html.classList.toggle('police-opendyslexic', p.police === 'opendyslexic')
      html.style.fontSize = p.tailleTexte === 100 ? '' : `${p.tailleTexte}%`
    })
  })
})
