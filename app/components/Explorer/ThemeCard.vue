<script setup lang="ts">
/** Tuile d'un thème. */
interface Props {
    slug: string
    label: string
    description: string
    icon: string
    tone: 'violet' | 'yellow' | 'corail' | 'mint'
}
defineProps<Props>()

const tones = {
    violet: 'bg-violet-50',
    yellow: 'bg-yellow-weak',
    corail: 'bg-corail-weak',
    mint: 'bg-mint-weak',
}
</script>

<template>
    <NuxtLink :to="`/themes/${slug}`" class="flex flex-col gap-3 rounded-l bg-white p-4 no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline focus-visible:outline-2 focus-visible:outline-violet">
        <span class="flex size-12 items-center justify-center rounded-m" :class="tones[tone]">
            <img :src="icon" alt="" class="size-6">
        </span>
        <span class="flex flex-col gap-1">
            <span class="text-base font-semibold leading-[1.375rem] text-prune">{{ label }}</span>
            <span class="body font-normal text-gris-600">{{ description }}</span>
        </span>
    </NuxtLink>
</template>
