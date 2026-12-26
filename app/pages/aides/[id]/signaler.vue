<script setup lang="ts">
const route = useRoute()
useSeoMeta({ title: 'Signaler un problème · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Signaler un problème" :back-to="`/aides/${route.params.id}`" />
    <!-- L'API n'accepte les signalements que sur les contenus, pas sur les aides -->
    <LayoutBaseEmptyState icon="/icons/menu/signaler.svg" title="Une erreur sur cette fiche ?" text="Décris-la à l’équipe en posant une question.">
        <NuxtLink to="/faq/poser-une-question" class="no-underline hover:underline">Écrire à l’équipe</NuxtLink>
    </LayoutBaseEmptyState>
</template>
