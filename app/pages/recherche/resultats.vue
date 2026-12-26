<script setup lang="ts">
useSeoMeta({ title: 'Résultats · HelpMMI' })

const route = useRoute()
const { user } = useAuth()
const { iuts, liste, categories } = useAides()
const { parIut } = useContacts()

const q = computed(() => String(route.query.q ?? '').trim())
const recherche = ref(q.value)
watch(q, (valeur) => { recherche.value = valeur })

const { ajouter } = useRecherchesRecentes()
onMounted(() => watch(q, (valeur) => { if (valeur) ajouter(valeur) }, { immediate: true }))

const { data, status } = await useAsyncData(
    'recherche-resultats',
    async () => {
        const idIut = user.value?.idIut ?? (await iuts()).items[0]?.id
        if (!q.value || !idIut) return { aides: [], contacts: [], categories: [] }
        const [aides, contacts, cats] = await Promise.all([liste({ idIut, q: q.value }), parIut(idIut), categories(idIut)])
        // Les contacts n'ont pas de recherche côté API : filtrage ici
        const mot = q.value.toLowerCase()
        return {
            aides: aides.items,
            categories: cats,
            contacts: contacts.filter(c => `${c.service} ${c.description}`.toLowerCase().includes(mot)),
        }
    },
    { watch: [q], default: () => ({ aides: [], contacts: [], categories: [] }) },
)

const themeDe = (idCategorie: number) => themeDeCategorie(data.value.categories.find(c => c.id === idCategorie)?.label)
const total = computed(() => data.value.aides.length + data.value.contacts.length)

// Filtres : les catégories présentes parmi les aides trouvées
const filtre = ref(0)
watch(q, () => { filtre.value = 0 })
const filtres = computed(() => data.value.categories
    .map(c => ({ id: c.id, label: c.label, nombre: data.value.aides.filter(a => a.idCategorie === c.id).length }))
    .filter(c => c.nombre))
const aidesAffichees = computed(() => filtre.value ? data.value.aides.filter(a => a.idCategorie === filtre.value) : data.value.aides)
</script>

<template>
    <div class="flex items-center gap-3 pt-2">
        <LayoutBaseButtonIcon icon="/icons/retour.svg" label="Retour à la recherche" to="/recherche" />
        <h1 class="sr-only">Résultats</h1>
        <RechercheForm v-model="recherche" />
    </div>

    <p v-if="status === 'pending'" class="body text-gris-600">Recherche…</p>
    <FormAlert v-else-if="status === 'error'">La recherche a échoué. Réessaie plus tard.</FormAlert>
    <template v-else-if="total">
        <h2 class="text-base text-prune" role="status">{{ total }} résultat{{ total > 1 ? 's' : '' }} pour « {{ q }} »</h2>

        <RechercheFiltres v-if="filtres.length > 1" v-model="filtre" :items="filtres" :total="data.aides.length" />

        <template v-if="data.aides.length">
            <h3 class="text-xs font-semibold uppercase text-gris-600">Aides</h3>
            <AideCard v-for="aide in aidesAffichees" :key="aide.id" :aide="aide" :theme="themeDe(aide.idCategorie)" />
        </template>

        <template v-if="!filtre && data.contacts.length">
            <h3 class="text-xs font-semibold uppercase text-gris-600">Contacts</h3>
            <ul class="rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
                <ContactItem v-for="contact in data.contacts" :key="contact.id" :contact="contact" />
            </ul>
        </template>
    </template>
    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/question.svg"
        :title="q ? `Aucun résultat pour « ${q} »` : 'Tape ce que tu cherches'"
        text="Essaie un autre mot, ou pose ta question dans la FAQ."
    >
        <NuxtLink to="/faq" class="no-underline hover:underline">Voir la FAQ</NuxtLink>
    </LayoutBaseEmptyState>
</template>
