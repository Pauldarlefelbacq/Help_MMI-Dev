<script setup lang="ts">
useSeoMeta({ title: 'Prendre rendez-vous · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Prendre rendez-vous" back-to="/contacts" />
    <!-- L'API n'a pas de route pour cet écran -->
    <LayoutBaseEmptyState icon="/icons/menu/horaire.svg" title="Bientôt disponible" text="La prise de rendez-vous en ligne n’existe pas encore. Écris au service avec un modèle de mail.">
        <NuxtLink to="/modeles-mail/rendez-vous" class="no-underline hover:underline">Ouvrir le modèle</NuxtLink>
    </LayoutBaseEmptyState>
</template>
