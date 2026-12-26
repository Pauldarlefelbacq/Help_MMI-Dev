<script setup lang="ts">
import type { Aide } from '~/types/types'
import type { ThemeSlug } from '~/utils/themes'

/** Carte d'une aide : toute la carte ouvre la fiche. */
interface Props {
    aide: Aide
    categorie?: string
    /** Choisit l'icône et la couleur ; sans thème, une étoile violette */
    theme?: ThemeSlug
}
const props = defineProps<Props>()

const couleurs = {
    violet: { fond: 'bg-violet-50', icone: 'bg-violet' },
    yellow: { fond: 'bg-yellow-weak', icone: 'bg-yellow-strong' },
    corail: { fond: 'bg-corail-weak', icone: 'bg-corail-strong' },
    mint: { fond: 'bg-mint-weak', icone: 'bg-mint-strong' },
}

const visuel = computed(() => {
    const theme = THEMES.find(t => t.slug === props.theme)
    return { image: theme?.icon ?? '/icons/menu/etoile.svg', ...couleurs[theme?.tone ?? 'violet'] }
})
</script>

<template>
    <NuxtLink
        :to="`/aides/${aide.id}`"
        class="flex w-full items-center gap-3 rounded-l bg-white p-[14px] no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
    >
        <span class="flex size-[52px] shrink-0 items-center justify-center rounded-m" :class="visuel.fond">
            <span class="size-6" :class="visuel.icone" :style="{ maskImage: `url(${visuel.image})`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }" aria-hidden="true" />
        </span>
        <span class="flex min-w-0 flex-1 flex-col gap-1">
            <span class="text-base font-semibold leading-[1.375rem] text-prune">{{ aide.nom }}</span>
            <span class="body truncate font-normal text-gris-600">{{ aide.organisme }} · {{ aide.delai }}</span>
            <span class="flex flex-wrap gap-2">
                <AdminBadge v-if="categorie" tone="violet">{{ categorie }}</AdminBadge>
                <AdminBadge tone="yellow">{{ aide.montant }}</AdminBadge>
            </span>
        </span>
    </NuxtLink>
</template>
