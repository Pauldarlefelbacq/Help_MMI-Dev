<script setup lang="ts">
// Écran prévu par la maquette (07 · Super-admin · Invitations).
// L'API n'a pas encore de rôle super-admin ni de route d'invitation : page en attente.
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Invitations · Back-office HelpMMI' })
</script>

<template>
    <AdminPageHeader title="Inviter un administrateur" subtitle="Le lien permet au secrétariat ou à la scolarité d’un département de créer son compte." />
    <LayoutBaseEmptyState
        icon="/icons/menu/mail.svg"
        title="Bientôt disponible"
        text="Les invitations nécessitent un rôle super-admin dans l’API, qui n’existe pas encore."
    />
</template>
