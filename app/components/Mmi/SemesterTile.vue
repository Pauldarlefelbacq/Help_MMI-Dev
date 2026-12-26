<script setup lang="ts">
interface Props {
    numero: number
    statut: string
    detail: string
    actif?: boolean
}
defineProps<Props>()
</script>

<template>
    <NuxtLink
        :to="`/mmi/semestres/${numero}`"
        class="flex flex-col items-center rounded-l border px-3 py-3 text-center no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
        :class="actif ? 'border-violet bg-violet text-white hover:text-white' : 'border-gris-300 bg-white text-prune hover:text-prune'"
    >
        <span class="text-xl font-bold">S{{ numero }}</span>
        <span class="text-xs font-semibold">{{ statut }}</span>
        <span class="text-xs font-normal" :class="actif ? 'text-violet-100' : 'text-gris-600'">{{ detail }}</span>
    </NuxtLink>
</template>
