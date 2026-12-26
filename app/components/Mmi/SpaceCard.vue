<script setup lang="ts">
interface Props {
    title: string
    description: string
    icon: string
    tone: 'violet' | 'yellow' | 'mint' | 'light'
    /** Sans adresse, la carte n'est pas cliquable et l'indique. */
    to?: string
}
const props = defineProps<Props>()

const NuxtLink = resolveComponent('NuxtLink')
const fonds = { violet: 'bg-violet text-white', yellow: 'bg-yellow-weak text-prune', mint: 'bg-mint-weak text-prune', light: 'bg-violet-50 text-prune' }
</script>

<template>
    <component
        :is="props.to ? NuxtLink : 'div'"
        :to="props.to"
        :target="props.to ? '_blank' : undefined"
        class="flex min-h-[166px] flex-col gap-2 rounded-l p-4 no-underline hover:no-underline"
        :class="fonds[tone]"
    >
        <span class="flex items-start justify-between">
            <span class="flex size-10 items-center justify-center rounded-m" :class="tone === 'violet' ? 'bg-white/20' : 'bg-white'">
                <MmiIcon :src="icon" />
            </span>
            <MmiIcon src="/icons/menu/externe.svg" :class="{ 'opacity-40': !to }" />
        </span>
        <span class="mt-1 text-base font-semibold leading-[1.375rem]">{{ title }}</span>
        <span class="body font-normal" :class="tone === 'violet' ? 'text-violet-100' : 'text-gris-600'">{{ description }}</span>
        <span v-if="!to" class="text-xs font-normal opacity-80">Lien à venir</span>
    </component>
</template>
