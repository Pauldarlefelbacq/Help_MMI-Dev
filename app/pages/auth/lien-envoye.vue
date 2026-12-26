<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Lien envoyé · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Lien envoyé" back-to="/auth/login" />
    <!-- L'API n'a pas de route pour cet écran -->
    <LayoutBaseEmptyState icon="/icons/mail.svg" title="Bientôt disponible" text="Aucun lien n’a été envoyé : la réinitialisation du mot de passe n’existe pas encore.">
        <NuxtLink to="/auth/login" class="no-underline hover:underline">Retour à la connexion</NuxtLink>
    </LayoutBaseEmptyState>
</template>
