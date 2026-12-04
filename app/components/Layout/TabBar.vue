<script setup lang="ts">
// Les 5 onglets de l'application (cf. arborescence Figma).
const tabs = [
    { label: 'Accueil', to: '/', icon: '/icons/nav/accueil.svg' },
    { label: 'Explorer', to: '/explorer', icon: '/icons/nav/explorer.svg' },
    { label: 'MMI', to: '/mmi', icon: '/icons/nav/mmi.svg' },
    { label: 'Livret', to: '/livret', icon: '/icons/nav/livret.svg' },
    { label: 'Profil', to: '/profil', icon: '/icons/nav/profil.svg' },
]

const route = useRoute()
function isActive(to: string) {
    return to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
    <nav
        aria-label="Navigation principale"
        class="fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[402px] justify-between gap-1 rounded-t-l bg-white px-3 pb-6 pt-[10px] shadow-[0_-4px_10px_rgba(48,36,65,0.08)]"
    >
        <NuxtLink
            v-for="tab in tabs"
            :key="tab.to"
            :to="tab.to"
            :aria-current="isActive(tab.to) ? 'page' : undefined"
            class="flex min-w-0 flex-1 flex-col items-center gap-1 rounded-m px-1 py-[6px] text-center no-underline focus-visible:outline-2 focus-visible:outline-violet"
            :class="isActive(tab.to) ? 'bg-violet-50 text-violet' : 'text-gris-600 hover:text-violet'"
        >
            <!-- Masque CSS : l'icône prend la couleur du texte (actif / inactif) -->
            <span
                class="size-[22px] bg-current"
                :style="{ maskImage: `url(${tab.icon})`, maskSize: 'contain', maskRepeat: 'no-repeat' }"
                aria-hidden="true"
            />
            <span class="text-[0.6875rem] font-medium leading-[14px]">{{ tab.label }}</span>
        </NuxtLink>
    </nav>
</template>
