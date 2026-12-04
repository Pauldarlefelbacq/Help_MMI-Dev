<script setup lang="ts">
interface Props {
    /** Chemin de l'icône (ex. /icons/retour.svg) */
    icon: string
    /** Texte accessible : le bouton n'a pas de texte visible */
    label: string
    /** Si défini, le bouton devient un lien */
    to?: string
}
defineProps<Props>()

const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
    <component
        :is="to ? NuxtLink : 'button'"
        :to="to"
        :type="to ? undefined : 'button'"
        :aria-label="label"
        class="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-m border border-violet-100 bg-white transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
    >
        <img :src="icon" alt="" class="size-5">
    </component>
</template>
