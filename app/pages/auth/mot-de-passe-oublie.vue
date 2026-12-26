<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Mot de passe oublié · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Mot de passe oublié" back-to="/auth/login" />
    <!-- L'API n'a pas de route de réinitialisation -->
    <LayoutBaseEmptyState icon="/icons/mail.svg" title="Pas encore disponible en ligne" text="Contacte le secrétariat MMI pour récupérer l’accès à ton compte.">
        <NuxtLink to="/auth/login" class="no-underline hover:underline">Retour à la connexion</NuxtLink>
    </LayoutBaseEmptyState>
</template>
