<script setup lang="ts">
interface Props {
    title: string
    initials: string
    name: string
    email: string
    badges?: string[]
    /** Lien du bouton réglages en haut à droite */
    settingsTo?: string
}
defineProps<Props>()
</script>

<template>
    <!-- Bandeau violet pleine largeur (sort des marges du layout) -->
    <header class="-mx-5 -mt-4 flex flex-col gap-[14px] rounded-b-xl bg-violet px-5 pb-7 pt-10">
        <div class="flex items-center justify-between">
            <h1 class="text-xl font-bold leading-[26px] text-white">{{ title }}</h1>
            <NuxtLink
                v-if="settingsTo"
                :to="settingsTo"
                aria-label="Modifier mes informations"
                class="flex size-[42px] items-center justify-center rounded-m bg-white/15 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
            >
                <img src="/icons/menu/reglages.svg" alt="" class="size-5">
            </NuxtLink>
        </div>

        <div class="flex items-center gap-[14px]">
            <span class="flex size-[72px] shrink-0 items-center justify-center rounded-l bg-white text-xl font-bold text-violet" aria-hidden="true">
                {{ initials }}
            </span>
            <div class="flex min-w-0 flex-1 flex-col gap-[6px]">
                <p class="text-xl font-bold leading-[26px] text-white">{{ name }}</p>
                <p class="body break-all text-violet-100">{{ email }}</p>
                <ul v-if="badges?.length" class="flex flex-wrap gap-[6px]">
                    <li
                        v-for="badge in badges"
                        :key="badge"
                        class="rounded-full bg-white/20 px-2 py-[3px] text-xs font-semibold leading-[14px] text-white"
                    >
                        {{ badge }}
                    </li>
                </ul>
            </div>
        </div>
    </header>
</template>
