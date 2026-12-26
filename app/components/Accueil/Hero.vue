<script setup lang="ts">
import type { User } from '~/types/types'

/** Bandeau violet de l'accueil : marque, raccourcis du compte et recherche. */
interface Props {
    user: User | null
}
defineProps<Props>()
</script>

<template>
    <!-- Pleine largeur : sort des marges du layout -->
    <header class="-mx-5 -mt-4 flex flex-col gap-4 rounded-b-xl bg-violet px-5 pb-6 pt-6">
        <div class="flex items-center gap-3">
            <span class="flex size-[42px] shrink-0 items-center justify-center rounded-m bg-white">
                <img src="/icons/logo-symbole.svg" alt="" class="size-8">
            </span>
            <span class="flex flex-1 flex-col">
                <span class="text-base font-bold leading-5 text-white">HelpMMI</span>
                <span class="text-xs text-violet-100">Ton copilote étudiant</span>
            </span>
            <NuxtLink to="/notifications" aria-label="Notifications" class="flex size-[42px] items-center justify-center rounded-m bg-white/15 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white">
                <span class="size-5 bg-white" :style="{ maskImage: 'url(/icons/menu/cloche.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
            </NuxtLink>
            <NuxtLink v-if="user" to="/profil" aria-label="Mon profil" class="flex size-[42px] items-center justify-center rounded-full bg-white text-violet no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-white">
                {{ initiales(user) }}
            </NuxtLink>
        </div>

        <div class="flex items-center gap-2">
            <div class="flex flex-1 flex-col items-start gap-2">
                <span v-if="user" class="rounded-full bg-white/20 px-[10px] py-1 text-xs font-semibold text-white">Bonjour {{ user.prenom }}</span>
                <h1 class="text-white">On avance ensemble dans ta vie étudiante.</h1>
            </div>
            <img src="/images/etudiante-casque.png" alt="" class="h-[110px] w-24 shrink-0 object-contain">
        </div>

        <NuxtLink to="/recherche" class="flex items-center gap-3 rounded-l bg-white px-4 py-3 text-[0.938rem] font-normal text-gris-600 no-underline hover:text-violet hover:no-underline focus-visible:outline-2 focus-visible:outline-white">
            <span class="size-5 shrink-0 bg-violet" :style="{ maskImage: 'url(/icons/menu/recherche.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
            Rechercher une aide, un service…
        </NuxtLink>
    </header>
</template>
