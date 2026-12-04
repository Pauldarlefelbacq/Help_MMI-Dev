<script setup lang="ts">
interface Props {
    label: string
    value: number | string
    hint?: string
    icon: string
    to?: string
}
const props = defineProps<Props>()
const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
    <component
        :is="props.to ? NuxtLink : 'div'"
        :to="props.to"
        class="flex flex-col gap-3 rounded-l bg-white p-5 no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
        :class="{ 'transition-shadow hover:shadow-[0_6px_20px_rgba(48,36,65,0.12)]': props.to }"
    >
        <span class="flex items-center gap-3">
            <span class="flex size-10 items-center justify-center rounded-m bg-violet-50">
                <span class="size-5 bg-violet" :style="{ maskImage: `url(${icon})`, maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
            </span>
            <span class="body text-gris-600">{{ label }}</span>
        </span>
        <span class="title text-prune">{{ value }}</span>
        <span v-if="hint" class="body text-gris-600">{{ hint }}</span>
    </component>
</template>
