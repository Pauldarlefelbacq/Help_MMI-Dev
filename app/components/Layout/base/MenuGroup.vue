<script setup lang="ts">
interface Props {
    /** Titre de section, affiché en petites capitales au-dessus de la carte */
    title?: string
}
defineProps<Props>()
const id = useId()
</script>

<template>
    <section class="flex w-full flex-col gap-[18px]" :aria-labelledby="title ? id : undefined">
        <h2 v-if="title" :id="id" class="text-xs font-semibold uppercase leading-[14px] text-gris-600">{{ title }}</h2>
        <ul class="flex w-full flex-col rounded-l bg-white px-[14px] py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <slot />
        </ul>
    </section>
</template>
