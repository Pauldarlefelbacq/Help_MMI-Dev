<script setup lang="ts">
interface Props {
    title: string
    subtitle?: string
    /** Lien interne ou externe. Sans lien, la carte n'est pas cliquable. */
    to?: string
}
const props = defineProps<Props>()

const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
    <component
        :is="props.to ? NuxtLink : 'div'"
        :to="props.to"
        class="flex w-full items-center gap-3 rounded-l bg-white p-4 no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline"
    >
        <span class="flex min-w-0 flex-1 flex-col">
            <span class="font-semibold text-prune">{{ title }}</span>
            <span v-if="subtitle" class="body text-gris-600">{{ subtitle }}</span>
        </span>
        <slot />
    </component>
</template>
