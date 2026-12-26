<script setup lang="ts">
/** Raccourcis en puces : chaque puce est un lien. */
interface Props {
    items: { label: string, to: string }[]
}
defineProps<Props>()
</script>

<template>
    <ul class="flex flex-wrap gap-2">
        <li v-for="item in items" :key="item.label">
            <NuxtLink :to="item.to" class="body inline-flex rounded-full border border-gris-300 bg-white px-[14px] py-[9px] font-semibold text-prune no-underline hover:border-violet-400 hover:text-prune hover:no-underline focus-visible:outline-2 focus-visible:outline-violet">
                {{ item.label }}
            </NuxtLink>
        </li>
    </ul>
</template>
