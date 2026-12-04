<script setup lang="ts">
interface Props {
    label: string
    description?: string
    /** Chemin de l'icône de la pastille */
    icon: string
    /** Couleur de la pastille, selon la maquette */
    tone?: 'violet' | 'mint' | 'yellow' | 'corail'
    /** Lien de destination. Sans lien, la ligne est un bouton qui émet `click`. */
    to?: string
}
const props = withDefaults(defineProps<Props>(), { tone: 'violet' })
defineEmits<{ click: [] }>()

const NuxtLink = resolveComponent('NuxtLink')
const toneClass = {
    violet: 'bg-violet-50',
    mint: 'bg-mint-weak',
    yellow: 'bg-yellow-weak',
    corail: 'bg-corail-weak',
}
</script>

<template>
    <li class="border-b border-violet-50 last:border-b-0">
        <component
            :is="props.to ? NuxtLink : 'button'"
            :to="props.to"
            :type="props.to ? undefined : 'button'"
            class="flex w-full cursor-pointer items-center gap-3 rounded-m py-3 text-left no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            @click="!props.to && $emit('click')"
        >
            <span class="flex size-[38px] shrink-0 items-center justify-center rounded-m" :class="toneClass[props.tone]">
                <img :src="icon" alt="" class="size-[18px]">
            </span>
            <span class="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span class="body font-semibold text-prune">{{ label }}</span>
                <span v-if="description" class="body text-gris-600">{{ description }}</span>
            </span>
            <slot name="end" />
            <img src="/icons/menu/chevron.svg" alt="" class="size-[18px] shrink-0">
        </component>
    </li>
</template>
