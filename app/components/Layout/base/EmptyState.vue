<script setup lang="ts">
interface Props {
    title: string
    text?: string
    /** Chemin d'une icône affichée dans la pastille */
    icon?: string
}
defineProps<Props>()
</script>

<template>
    <div class="flex w-full flex-col items-center gap-2 rounded-l border border-dashed border-gris-300 bg-white px-5 py-6 text-center">
        <span v-if="icon" class="mb-1 flex size-12 items-center justify-center rounded-m bg-violet-50">
            <img :src="icon" alt="" class="size-6">
        </span>
        <h3 class="text-prune">{{ title }}</h3>
        <p v-if="text" class="body text-gris-600">{{ text }}</p>
        <slot />
    </div>
</template>
