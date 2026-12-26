<script setup lang="ts">
/** Onglets en puces : chaque puce est un lien, la page courante est cochée. */
interface Props {
    items: { label: string, to: string }[]
    label: string
}
defineProps<Props>()

const route = useRoute()
</script>

<template>
    <nav :aria-label="label">
        <ul class="flex flex-wrap gap-2">
            <li v-for="item in items" :key="item.to">
                <NuxtLink
                    :to="item.to"
                    :aria-current="route.path === item.to ? 'page' : undefined"
                    class="body inline-flex items-center gap-[6px] rounded-full border px-[14px] py-[9px] font-semibold no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
                    :class="route.path === item.to ? 'border-violet bg-violet text-white hover:text-white' : 'border-gris-300 bg-white text-prune hover:border-violet-400 hover:text-prune'"
                >
                    <img v-if="route.path === item.to" src="/icons/valider-blanc.svg" alt="" class="size-[14px]">
                    {{ item.label }}
                </NuxtLink>
            </li>
        </ul>
    </nav>
</template>
