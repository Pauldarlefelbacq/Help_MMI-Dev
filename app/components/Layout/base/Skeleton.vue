<script setup lang="ts">
/** Cartes grises affichées pendant le chargement : la page garde sa forme. */
interface Props {
    cartes?: number
}
withDefaults(defineProps<Props>(), { cartes: 3 })
</script>

<template>
    <div role="status" class="flex w-full flex-col gap-3">
        <span class="sr-only">Chargement…</span>
        <div v-for="i in cartes" :key="i" class="flex animate-pulse items-center gap-3 rounded-l bg-white p-[14px] shadow-[0_4px_16px_rgba(48,36,65,0.06)]" aria-hidden="true">
            <span class="size-[52px] shrink-0 rounded-m bg-violet-50" />
            <span class="flex flex-1 flex-col gap-2">
                <span class="h-4 w-3/4 rounded-s bg-violet-100" />
                <span class="h-3 w-1/2 rounded-s bg-violet-50" />
            </span>
        </div>
    </div>
</template>
