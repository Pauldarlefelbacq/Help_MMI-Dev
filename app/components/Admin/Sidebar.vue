<script setup lang="ts">
import type { Iut } from '~/types/types'

interface Props {
    /** Nombre de demandes à traiter (pastille rouge sur « Demandes reçues ») */
    pendingCount?: number
}
defineProps<Props>()

const api = useApi()
const { user, logout } = useAuth()
const route = useRoute()

const { data: iut } = await useAsyncData('admin-iut', () =>
    user.value?.idIut ? api<Iut>(`/api/iuts/${user.value.idIut}`) : Promise.resolve(null),
)

const items = [
    { label: 'Tableau de bord', to: '/admin', icon: '/icons/nav/accueil.svg' },
    { label: 'Comptes', to: '/admin/comptes', icon: '/icons/nav/profil.svg' },
    { label: 'Contacts', to: '/admin/contacts', icon: '/icons/menu/telephone.svg' },
    { label: 'Fiches & livret', to: '/admin/fiches', icon: '/icons/nav/livret.svg' },
    { label: 'Simulateur', to: '/admin/simulateur', icon: '/icons/menu/etoile.svg' },
    { label: 'Demandes reçues', to: '/admin/demandes', icon: '/icons/menu/question.svg', counter: true },
]

const isActive = (to: string) => to === '/admin' ? route.path === '/admin' : route.path.startsWith(to)

async function onLogout() {
    await logout()
    await navigateTo('/admin/connexion', { replace: true })
}
</script>

<template>
    <aside class="flex h-full w-[260px] shrink-0 flex-col gap-6 bg-prune px-[14px] py-6 text-white">
        <NuxtLink to="/admin" class="flex items-center gap-3 px-2 no-underline hover:no-underline" aria-label="HelpMMI, tableau de bord">
            <img src="/icons/logo-symbole.svg" alt="" class="size-11">
            <span class="flex flex-col">
                <span class="text-2xl font-extrabold leading-none tracking-tight text-white">HelpMMI</span>
                <span class="text-[0.64rem] font-medium text-violet-100">Toutes tes aides en un clic</span>
            </span>
        </NuxtLink>

        <div class="flex items-center gap-2 rounded-m bg-white/10 px-[14px] py-3">
            <span class="size-2 shrink-0 rounded-full bg-mint-strong" aria-hidden="true" />
            <span class="flex min-w-0 flex-col">
                <span class="text-[0.6875rem] font-semibold uppercase text-violet-100">Espace</span>
                <span class="truncate text-[0.938rem] font-semibold">{{ iut?.nom ?? '—' }}</span>
            </span>
        </div>

        <nav aria-label="Back-office" class="flex flex-col gap-1">
            <span class="px-3 pb-1 text-[0.6875rem] font-semibold uppercase text-violet-100">Gestion</span>
            <NuxtLink
                v-for="item in items"
                :key="item.to"
                :to="item.to"
                :aria-current="isActive(item.to) ? 'page' : undefined"
                class="flex h-11 items-center gap-3 rounded-m px-3 text-[0.938rem] font-semibold no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-white"
                :class="isActive(item.to) ? 'bg-violet text-white hover:text-white' : 'text-violet-100 hover:bg-white/10 hover:text-white'"
            >
                <span class="size-5 shrink-0 bg-current" :style="{ maskImage: `url(${item.icon})`, maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                <span class="flex-1">{{ item.label }}</span>
                <span
                    v-if="item.counter && pendingCount"
                    class="rounded-full px-2 py-[2px] text-[0.6875rem] font-semibold"
                    :class="isActive(item.to) ? 'bg-white text-violet' : 'bg-corail-strong text-white'"
                    :aria-label="`${pendingCount} à traiter`"
                >{{ pendingCount }}</span>
            </NuxtLink>
        </nav>

        <div v-if="user" class="mt-auto flex items-center gap-3 rounded-m bg-white/10 p-3">
            <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint-weak text-xs font-semibold text-prune" aria-hidden="true">
                {{ initiales(user) }}
            </span>
            <span class="flex min-w-0 flex-1 flex-col">
                <span class="truncate text-[0.813rem] font-semibold">{{ user.prenom }} {{ user.nom }}</span>
                <span class="truncate text-[0.6875rem] text-violet-100">Administrateur</span>
            </span>
            <button
                type="button"
                class="shrink-0 cursor-pointer rounded-s px-2 py-1 text-[0.6875rem] font-semibold text-violet-100 hover:bg-white/10 hover:text-white"
                @click="onLogout"
            >
                Quitter
            </button>
        </div>
    </aside>
</template>
