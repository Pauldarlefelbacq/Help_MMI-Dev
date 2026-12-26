<script setup lang="ts">
useSeoMeta({ title: 'Rendez-vous · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Rendez-vous" back-to="/contacts" />
    <!-- L'API n'a pas de route pour cet écran -->
    <LayoutBaseEmptyState icon="/icons/menu/horaire.svg" title="Bientôt disponible" text="Aucun rendez-vous n’est enregistré : la prise de rendez-vous en ligne n’existe pas encore.">
        <NuxtLink to="/contacts" class="no-underline hover:underline">Voir les contacts</NuxtLink>
    </LayoutBaseEmptyState>
</template>
