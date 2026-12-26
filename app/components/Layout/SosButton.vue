<script setup lang="ts">
// Inutile sur la page Urgence elle-même
const route = useRoute()

// Dès qu'on fait défiler, seul l'icône reste pour couvrir moins le contenu
const reduit = ref(false)
const suivre = () => { reduit.value = window.scrollY > 40 }
onMounted(() => {
    suivre()
    window.addEventListener('scroll', suivre, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', suivre))
</script>

<template>
    <NuxtLink
        v-if="route.path !== '/urgence'"
        to="/urgence"
        aria-label="SOS, accéder aux numéros d’urgence"
        class="fixed bottom-[114px] right-[max(24px,calc(50%-177px))] z-10 flex items-center justify-center rounded-full bg-corail-strong h-12 min-w-12 px-[14px] text-[0.938rem] font-semibold text-white no-underline shadow-[0_8px_20px_rgba(214,58,47,0.35)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-corail-strong"
    >
        <img src="/icons/alerte.svg" alt="" class="size-5">
        <!-- Le nom accessible reste porté par aria-label -->
        <span class="overflow-hidden whitespace-nowrap transition-all" :class="reduit ? 'max-w-0' : 'ml-[6px] max-w-[60px]'">SOS</span>
    </NuxtLink>
</template>
