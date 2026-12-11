<script setup lang="ts">
useSeoMeta({ title: 'Contacts utiles · HelpMMI' })

const { user } = useAuth()
const { iuts, parIut, categories } = useContacts()

// IUT affiché : celui de l'étudiant·e, sinon un choix parmi les IUT
const { data: listeIuts } = await useAsyncData('contacts-iuts', iuts)
const idIut = ref<number | null>(user.value?.idIut ?? listeIuts.value?.items[0]?.id ?? null)
const iut = computed(() => listeIuts.value?.items.find(i => i.id === idIut.value) ?? null)

const { data, status } = await useAsyncData(
    'contacts-annuaire',
    async () => {
        if (!idIut.value) return { contacts: [], categories: [] }
        const [contacts, cats] = await Promise.all([parIut(idIut.value), categories(idIut.value)])
        return { contacts, categories: cats }
    },
    { watch: [idIut], default: () => ({ contacts: [], categories: [] }) },
)

const recherche = ref('')
const filtre = ref<number | null>(null)
watch(idIut, () => { filtre.value = null })
const vue = ref<'liste' | 'carte'>('liste')

const filtres = computed(() => [
    { value: null, label: 'Tous' },
    ...data.value.categories.map(c => ({ value: c.id as number | null, label: c.label })),
])

const visibles = computed(() => {
    const q = recherche.value.trim().toLowerCase()
    return data.value.contacts.filter(c =>
        (filtre.value === null || c.idCategorie === filtre.value)
        && (!q || `${c.service} ${c.description}`.toLowerCase().includes(q)),
    )
})

// Regroupement par catégorie, comme dans la maquette
const groupes = computed(() => data.value.categories
    .map(cat => ({ cat, contacts: visibles.value.filter(c => c.idCategorie === cat.id) }))
    .filter(g => g.contacts.length))

const points = computed(() => contactsVersPoints(visibles.value))
</script>

<template>
    <LayoutHeader title="Contacts utiles" back-to="/explorer" />

    <LayoutBaseSearch v-model="recherche" label="Chercher un service" placeholder="Chercher un service…" />

    <div v-if="!user?.idIut && (listeIuts?.items.length ?? 0) > 1" class="flex flex-col gap-1">
        <label for="choix-iut" class="text-xs font-medium text-gris-600">Site</label>
        <select id="choix-iut" v-model="idIut" class="w-full rounded-m border border-gris-300 bg-white px-4 py-3 text-[0.938rem] text-prune">
            <option v-for="i in listeIuts?.items" :key="i.id" :value="i.id">{{ i.nom }}</option>
        </select>
    </div>

    <div class="-mx-5 overflow-x-auto px-5 [scrollbar-width:none]">
        <AdminFilters v-model="filtre" :options="filtres" label="Filtrer par catégorie" class="!flex-nowrap" />
    </div>

    <div class="flex rounded-full bg-white p-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]" role="radiogroup" aria-label="Affichage">
        <button
            v-for="option in [{ v: 'liste', l: 'Liste' }, { v: 'carte', l: 'Carte' }] as const"
            :key="option.v"
            type="button"
            role="radio"
            :aria-checked="vue === option.v"
            class="flex-1 cursor-pointer rounded-full py-2 text-[0.813rem] font-semibold"
            :class="vue === option.v ? 'bg-violet text-white' : 'text-gris-600 hover:text-violet'"
            @click="vue = option.v"
        >
            {{ option.l }}
        </button>
    </div>

    <p v-if="status === 'pending' && !data.contacts.length" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger les contacts. Réessaie plus tard.</FormAlert>

    <!-- Vue carte : le même composant que sur la fiche, avec tous les contacts filtrés -->
    <template v-else-if="vue === 'carte'">
        <CarteMap :points="points" label="Carte des contacts" class="h-[420px]" />
        <p class="body text-gris-600">
            {{ points.length }} contact{{ points.length > 1 ? 's' : '' }} sur la carte
            <template v-if="visibles.length > points.length"> · {{ visibles.length - points.length }} sans position</template>.
            Touche un pin pour ouvrir la fiche.
        </p>
    </template>

    <!-- Vue liste, groupée par catégorie -->
    <template v-else-if="groupes.length">
        <section v-for="groupe in groupes" :key="groupe.cat.id" class="flex flex-col gap-3" :aria-labelledby="`cat-${groupe.cat.id}`">
            <h2 :id="`cat-${groupe.cat.id}`" class="text-xs font-semibold uppercase text-gris-600">{{ groupe.cat.label }}</h2>
            <ul class="rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
                <ContactItem v-for="contact in groupe.contacts" :key="contact.id" :contact="contact" />
            </ul>
        </section>
    </template>
    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/telephone.svg"
        :title="recherche || filtre ? 'Aucun contact ne correspond' : 'Aucun contact pour l’instant'"
        :text="recherche || filtre ? 'Essaie un autre mot ou une autre catégorie.' : `Les contacts de ${iut?.nom ?? 'ton IUT'} apparaîtront ici.`"
    />
</template>
