<script setup lang="ts">
interface Props {
    /** Petit texte en majuscules au-dessus du titre */
    eyebrow?: string
    title: string
    text?: string
    /** Illustration décorative à droite */
    image?: string
    /** light = fond violet clair (défaut) · violet = bandeau violet plein */
    variant?: 'light' | 'violet'
}
withDefaults(defineProps<Props>(), { variant: 'light' })
</script>

<template>
    <section
        class="flex w-full items-center gap-2 overflow-hidden py-4 pl-[18px] pr-[6px]"
        :class="variant === 'violet' ? 'rounded-xl bg-violet py-5 pl-5' : 'rounded-l bg-violet-50'"
    >
        <div class="flex flex-1 flex-col gap-1" :class="{ 'gap-2': variant === 'violet' }">
            <span v-if="eyebrow" class="text-xs font-semibold uppercase" :class="variant === 'violet' ? 'text-violet-100' : 'text-violet'">{{ eyebrow }}</span>
            <h2 :class="variant === 'violet' ? 'text-white' : 'text-prune'">{{ title }}</h2>
            <p v-if="text" class="body" :class="variant === 'violet' ? 'text-violet-100' : 'text-gris-600'">{{ text }}</p>
            <slot />
        </div>
        <img v-if="image" :src="image" alt="" class="h-[110px] w-24 shrink-0 object-contain">
    </section>
</template>
