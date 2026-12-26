<script setup lang="ts">
useSeoMeta({ title: 'Fiches aides · HelpMMI' })

const { user } = useAuth()
const { iuts, liste, categories } = useAides()

// IUT affiché : celui de l'étudiant·e, sinon un choix parmi les IUT
const { data: listeIuts, error: erreurIuts } = await useAsyncData('aides-iuts', iuts)
const idIut = ref<number | null>(user.value?.idIut ?? listeIuts.value?.items[0]?.id ?? null)

const recherche = ref('')
const filtre = ref<number | null>(null)
watch(idIut, () => { filtre.value = null })

const { data: cats } = await useAsyncData(
    'aides-categories',
    async () => idIut.value ? categories(idIut.value) : [],
    { watch: [idIut], default: () => [] },
)

// Recherche et filtre sont appliqués par l'API (q, idCategorie)
const { data, status } = await useAsyncData(
    'aides-liste',
    async () => idIut.value
        ? liste({ idIut: idIut.value, idCategorie: filtre.value ?? undefined, q: recherche.value.trim() || undefined })
        : null,
    { watch: [idIut, filtre, recherche] },
)

const filtres = computed(() => [
    { value: null, label: 'Tout' },
    ...cats.value.map(c => ({ value: c.id as number | null, label: c.label })),
])
const nomCategorie = (id: number) => cats.value.find(c => c.id === id)?.label
</script>

<template>
    <LayoutHeader title="Fiches aides" back-to="/explorer" />

    <LayoutBaseSearch v-model="recherche" label="Chercher une aide" placeholder="Chercher une aide…" />

    <IutSelect v-if="!user?.idIut && (listeIuts?.items.length ?? 0) > 1" v-model="idIut" :iuts="listeIuts?.items ?? []" />

    <div v-if="cats.length" class="-mx-5 overflow-x-auto px-5 [scrollbar-width:none]">
        <AdminFilters v-model="filtre" :options="filtres" label="Filtrer par catégorie" class="!flex-nowrap" />
    </div>

    <FormAlert v-if="erreurIuts || status === 'error'">Impossible de charger les aides. Réessaie plus tard.</FormAlert>
    <p v-else-if="status === 'pending' && !data" class="body text-gris-600">Chargement…</p>
    <template v-else-if="data?.items.length">
        <p class="text-xs font-semibold uppercase text-gris-600">{{ data.total }} aide{{ data.total > 1 ? 's' : '' }}</p>
        <AideCard v-for="aide in data.items" :key="aide.id" :aide="aide" :categorie="nomCategorie(aide.idCategorie)" :theme="themeDeCategorie(nomCategorie(aide.idCategorie))" />
    </template>
    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/etoile.svg"
        :title="recherche || filtre ? 'Aucune aide ne correspond' : 'Aucune aide pour l’instant'"
        :text="recherche || filtre ? 'Essaie un autre mot ou une autre catégorie.' : 'Les aides de ton IUT apparaîtront ici.'"
    />
</template>
