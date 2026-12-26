<script setup lang="ts">
const route = useRoute()
const theme = THEMES.find(t => t.slug === route.params.slug)
if (!theme) throw createError({ statusCode: 404, statusMessage: 'Thème introuvable', fatal: true })

useSeoMeta({ title: `${theme.label} · HelpMMI` })

const { user } = useAuth()
const { iuts, liste, categories } = useAides()
const { parIut, categories: categoriesContacts } = useContacts()

const { data, status } = await useAsyncData(
    `theme-${theme.slug}`,
    async () => {
        const idIut = user.value?.idIut ?? (await iuts()).items[0]?.id
        if (!idIut) return { aides: [], contacts: [] }
        const [catsAides, aides, catsContacts, contacts] = await Promise.all([
            categories(idIut), liste({ idIut }), categoriesContacts(idIut), parIut(idIut),
        ])
        const idsAides = new Set(catsAides.filter(c => estDuTheme(c.label, theme.slug)).map(c => c.id))
        const idsContacts = new Set(catsContacts.filter(c => estDuTheme(c.label, theme.slug)).map(c => c.id))
        return {
            aides: aides.items.filter(a => idsAides.has(a.idCategorie)),
            contacts: contacts.filter(c => idsContacts.has(c.idCategorie)),
        }
    },
    { default: () => ({ aides: [], contacts: [] }) },
)

// La check-list de l'IUT dont le titre correspond au thème, s'il y en a une
const { data: listes } = await useLivret().checklists()
const { estFait } = useProgression('checklists')
const checklist = computed(() => {
    for (const l of listes.value) {
        const { titre, etapes } = decouperChecklist(l.text)
        if (estDuTheme(titre, theme.slug)) {
            const faites = etapes.filter(e => estFait(`${l.id}:${e}`)).length
            return { id: l.id, titre, faites, total: etapes.length }
        }
    }
    return undefined
})

const resume = computed(() => {
    const a = data.value.aides.length
    const c = data.value.contacts.length
    return `${a} aide${a > 1 ? 's' : ''} · ${c} contact${c > 1 ? 's' : ''}`
})
</script>

<template>
    <LayoutBaseBanner :title="theme!.label" :tone="theme!.tone" back-to="/themes" back-label="Retour aux thèmes">
        <div class="flex items-center gap-4">
            <span class="flex size-[72px] shrink-0 items-center justify-center rounded-l bg-white">
                <img :src="theme!.icon" alt="" class="size-9">
            </span>
            <div class="flex flex-col gap-1">
                <h1 class="text-prune">{{ THEME_DETAILS[theme!.slug].titre }}</h1>
                <p v-if="status === 'success'" class="body text-gris-600">{{ resume }}</p>
            </div>
        </div>
    </LayoutBaseBanner>

    <LivretLinkItem
        v-if="checklist"
        :to="`/checklists/${checklist.id}`"
        overline="Check-list"
        :title="checklist.titre"
        :subtitle="`${checklist.faites} / ${checklist.total} étapes`"
    />

    <LayoutBaseSkeleton v-if="status === 'pending'" />
    <FormAlert v-else-if="status === 'error'">Impossible de charger ce thème. Réessaie plus tard.</FormAlert>
    <template v-else-if="data.aides.length || data.contacts.length">
        <section v-if="data.aides.length" class="flex flex-col gap-3" aria-labelledby="aides">
            <h2 id="aides" class="text-prune">Les aides</h2>
            <AideCard v-for="aide in data.aides" :key="aide.id" :aide="aide" :theme="theme!.slug" />
        </section>
        <section v-if="data.contacts.length" class="flex flex-col gap-3" aria-labelledby="contacts">
            <h2 id="contacts" class="text-prune">Qui contacter</h2>
            <ul class="rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
                <ContactItem v-for="contact in data.contacts" :key="contact.id" :contact="contact" />
            </ul>
        </section>
    </template>
    <LayoutBaseEmptyState v-else :icon="theme!.icon" title="Rien dans ce thème pour l’instant" text="Cherche dans toutes les aides de ton IUT.">
        <NuxtLink to="/aides" class="no-underline hover:underline">Voir toutes les aides</NuxtLink>
    </LayoutBaseEmptyState>
</template>
