<script setup lang="ts">
interface Props {
    /** Petit texte en majuscules au-dessus du titre */
    eyebrow?: string
    title: string
    text?: string
    /** Illustration décorative à droite */
    image?: string
}
defineProps<Props>()
</script>

<template>
    <section class="flex w-full items-center gap-2 overflow-hidden rounded-l bg-violet-50 py-4 pl-[18px] pr-[6px]">
        <div class="flex flex-1 flex-col gap-1">
            <span v-if="eyebrow" class="text-xs font-semibold uppercase text-violet">{{ eyebrow }}</span>
            <h2 class="text-prune">{{ title }}</h2>
            <p v-if="text" class="body text-gris-600">{{ text }}</p>
        </div>
        <img v-if="image" :src="image" alt="" class="h-[110px] w-24 shrink-0 object-contain">
    </section>
</template>
