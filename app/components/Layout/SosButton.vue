<script setup lang="ts">
// Inutile sur la page Urgence elle-même
const route = useRoute()
</script>

<template>
    <NuxtLink
        v-if="route.path !== '/urgence'"
        to="/urgence"
        aria-label="SOS, accéder aux numéros d’urgence"
        class="fixed bottom-[114px] right-[max(24px,calc(50%-177px))] z-10 flex items-center gap-[6px] rounded-full bg-corail-strong py-3 pl-[14px] pr-[18px] text-[0.938rem] font-semibold text-white no-underline shadow-[0_8px_20px_rgba(214,58,47,0.35)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-corail-strong"
    >
        <img src="/icons/alerte.svg" alt="" class="size-5">
        SOS
    </NuxtLink>
</template>
