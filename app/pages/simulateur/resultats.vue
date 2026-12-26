<script setup lang="ts">
useSeoMeta({ title: 'Tes résultats · HelpMMI' })

const { user } = useAuth()
const { iuts, liste, categories } = useAides()
const { reponses, effacer } = useSimulateur()

const { data, status } = await useAsyncData(
    'simulateur-resultats',
    async () => {
        const idIut = user.value?.idIut ?? (await iuts()).items[0]?.id
        if (!idIut) return { aides: [], categories: [] }
        const [cats, aides] = await Promise.all([categories(idIut), liste({ idIut })])
        return { aides: aides.items, categories: cats }
    },
    { default: () => ({ aides: [], categories: [] }) },
)

const themes = computed(() => themesDesReponses(reponses.value))
const resultats = computed(() => {
    const ids = new Set(data.value.categories.filter(c => themes.value.some(t => estDuTheme(c.label, t))).map(c => c.id))
    return data.value.aides.filter(a => ids.has(a.idCategorie))
})
const titre = computed(() => {
    const n = resultats.value.length
    return n > 1 ? `${n} aides à regarder pour toi` : `${n} aide à regarder pour toi`
})

async function recommencer() {
    effacer()
    await navigateTo('/simulateur/etape/1')
}
</script>

<template>
    <LayoutHeader title="Tes résultats" back-to="/simulateur/etape/4" />

    <!-- Les réponses sont dans le localStorage : rien à afficher côté serveur -->
    <ClientOnly>
        <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
        <FormAlert v-else-if="status === 'error'">Impossible de charger les aides. Réessaie plus tard.</FormAlert>
        <template v-else-if="resultats.length">
            <h1 class="text-prune">{{ titre }}</h1>
            <p class="body text-gris-600">Vérifie les conditions sur chaque fiche : ce n’est pas une décision d’éligibilité.</p>
            <AideCard v-for="aide in resultats" :key="aide.id" :aide="aide" />
        </template>
        <LayoutBaseEmptyState v-else icon="/icons/menu/etoile.svg" title="Aucune aide trouvée" text="Essaie avec d’autres réponses, ou parcours toutes les aides.">
            <NuxtLink to="/aides" class="no-underline hover:underline">Voir toutes les aides</NuxtLink>
        </LayoutBaseEmptyState>
    </ClientOnly>

    <LayoutBaseButton variant="secondary" @click="recommencer">Effacer mes réponses</LayoutBaseButton>
</template>
