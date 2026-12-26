<script setup lang="ts">
useSeoMeta({ title: 'Liste d’attente · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Liste d’attente" back-to="/parrainage" />
    <!-- L'API n'a pas de route pour cet écran -->
    <LayoutBaseEmptyState icon="/icons/menu/horaire.svg" title="Bientôt disponible" text="La liste d’attente du parrainage n’est pas encore ouverte.">
        <NuxtLink to="/parrainage" class="no-underline hover:underline">Retour au parrainage</NuxtLink>
    </LayoutBaseEmptyState>
</template>
