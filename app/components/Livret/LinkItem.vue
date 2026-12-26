<script setup lang="ts">
interface Props {
    to: string
    title: string
    /** Petite ligne au-dessus du titre */
    overline?: string
    subtitle?: string
    done?: boolean
}
defineProps<Props>()
</script>

<template>
    <NuxtLink :to="to" class="flex w-full items-center gap-3 rounded-l bg-white p-4 no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <span class="flex min-w-0 flex-1 flex-col">
            <span v-if="overline" class="body text-gris-600">{{ overline }}</span>
            <span class="font-semibold text-prune">{{ title }}</span>
            <span v-if="subtitle" class="body line-clamp-1 text-gris-600">{{ subtitle }}</span>
        </span>
        <span v-if="done" class="flex size-7 shrink-0 items-center justify-center rounded-full bg-mint-strong">
            <img src="/icons/valider-blanc.svg" alt="Terminé" class="size-4">
        </span>
        <img v-else src="/icons/menu/chevron.svg" alt="" class="size-4 shrink-0">
    </NuxtLink>
</template>
