<script setup lang="ts">
const route = useRoute()
const { detail, categories, contact: trouverContact } = useAides()

const id = Number(route.params.id)
const { data, error, status } = await useAsyncData(`aide-${id}`, async () => {
    if (!Number.isInteger(id) || id <= 0) return null
    const aide = await detail(id)
    // Catégorie et contact sont des compléments : la fiche s'affiche même s'ils échouent
    const [cats, contact] = await Promise.all([
        categories(aide.idIut).catch(() => []),
        aide.idContact ? trouverContact(aide.idIut, aide.idContact).catch(() => null) : null,
    ])
    return { aide, categorie: cats.find(c => c.id === aide.idCategorie)?.label ?? null, contact }
})

const aide = computed(() => data.value?.aide ?? null)
const introuvable = computed(() => !error.value || parseApiError(error.value).status === 404)
const etapes = computed(() => aide.value?.etapes.map(e => ({ text: e.contenu })) ?? [])
// On n'ouvre que des liens web (pas de `javascript:` saisi par erreur)
const lien = computed(() => /^https?:\/\//i.test(aide.value?.lienAide ?? '') ? aide.value!.lienAide! : null)

const { enregistrer } = useAideHorsLigne()
onMounted(() => watch(aide, valeur => valeur && enregistrer(valeur), { immediate: true }))

useSeoMeta({ title: () => `${aide.value?.nom ?? 'Fiche aide'} · HelpMMI` })
</script>

<template>
    <header class="flex h-16 w-full items-center">
        <LayoutBaseButtonIcon icon="/icons/retour.svg" label="Retour aux aides" to="/aides" />
        <h1 class="flex-1 text-center text-base font-semibold leading-[1.375rem] text-prune">Fiche aide</h1>
        <LayoutBaseShareButton v-if="aide" :title="aide.nom" label="Partager cette aide" />
        <span v-else class="size-[42px] shrink-0" aria-hidden="true" />
    </header>

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>

    <template v-else-if="aide">
        <div class="flex flex-col gap-3 rounded-l bg-white p-5 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <div v-if="data?.categorie" class="flex gap-[6px]">
                <AdminBadge tone="violet">{{ data.categorie }}</AdminBadge>
            </div>
            <h2 class="text-[1.625rem] font-extrabold leading-8 text-prune">{{ aide.nom }}</h2>
            <p class="body text-gris-600">{{ aide.organisme }}</p>
            <LayoutBaseListenButton :text="[aide.nom, `Pour qui : ${aide.pourQui}`, `Délai : ${aide.delai}`, `Montant : ${aide.montant}`, ...aide.etapes.map(e => e.contenu), aide.aSavoir].filter(Boolean).join('. ')" />
        </div>

        <section class="flex flex-col gap-3" aria-labelledby="en-bref">
            <h2 id="en-bref" class="text-prune">En bref</h2>
            <dl class="grid grid-cols-3 items-start gap-[10px]">
                <AideInfoTile label="Pour qui" :value="aide.pourQui" />
                <AideInfoTile label="Délai" :value="aide.delai" tone="mint" />
                <AideInfoTile label="Montant" :value="aide.montant" tone="yellow" />
            </dl>
        </section>

        <section v-if="etapes.length" class="flex flex-col gap-3" aria-labelledby="comment-faire">
            <div>
                <h2 id="comment-faire" class="text-prune">Comment faire ?</h2>
                <p class="body text-gris-600">{{ etapes.length }} étape{{ etapes.length > 1 ? 's' : '' }}</p>
            </div>
            <LayoutBaseStepsList :items="etapes" />
        </section>

        <section v-if="aide.aSavoir" class="flex flex-col gap-2 rounded-l bg-yellow-weak p-4" aria-labelledby="a-savoir">
            <h3 id="a-savoir" class="text-prune">À savoir</h3>
            <p class="body whitespace-pre-line text-prune">{{ aide.aSavoir }}</p>
        </section>

        <a
            v-if="lien"
            :href="lien"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-[52px] items-center justify-center rounded-m bg-violet text-[0.938rem] font-semibold text-white no-underline hover:bg-violet-700 hover:text-white hover:no-underline"
        >Faire la demande</a>

        <section v-if="data?.contact" class="flex flex-col gap-3" aria-labelledby="contact-aide">
            <h2 id="contact-aide" class="text-prune">Qui peut t’aider ?</h2>
            <ul class="rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
                <ContactItem :contact="data.contact" />
            </ul>
        </section>
    </template>

    <LayoutBaseEmptyState v-else-if="introuvable" icon="/icons/menu/etoile.svg" title="Aide introuvable" text="Cette aide n’existe plus ou a été déplacée.">
        <NuxtLink to="/aides" class="no-underline hover:underline">Voir les aides</NuxtLink>
    </LayoutBaseEmptyState>
    <template v-else>
        <FormAlert>Impossible de charger cette aide. Réessaie plus tard.</FormAlert>
        <NuxtLink :to="`/aides/${id}/hors-ligne`" class="body text-center">Voir la copie enregistrée</NuxtLink>
    </template>
</template>
