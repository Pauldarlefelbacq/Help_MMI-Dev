<script setup lang="ts">
interface Props {
    /** Nom de l'écran, centré en haut du bandeau */
    title: string
    tone: 'violet' | 'yellow' | 'corail' | 'mint'
    backTo?: string
    backLabel?: string
}
withDefaults(defineProps<Props>(), { backLabel: 'Retour' })

const fonds = { violet: 'bg-violet-50', yellow: 'bg-yellow-weak', corail: 'bg-corail-weak', mint: 'bg-mint-weak' }
</script>

<template>
    <!-- Bandeau pleine largeur en tête d'écran -->
    <header class="-mx-5 -mt-4 flex flex-col gap-3 rounded-b-xl px-5 pb-6 pt-4" :class="fonds[tone]">
        <div class="flex min-h-[42px] items-center">
            <LayoutBaseButtonIcon v-if="backTo" icon="/icons/retour.svg" :label="backLabel" :to="backTo" />
            <p class="flex-1 text-center font-semibold text-prune">{{ title }}</p>
            <span v-if="backTo" class="size-[42px] shrink-0" aria-hidden="true" />
        </div>
        <slot />
    </header>
</template>
