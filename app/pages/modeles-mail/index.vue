<script setup lang="ts">
useSeoMeta({ title: 'Modèles de mail · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Modèles de mail" back-to="/explorer" />
    <h1 class="text-prune">Écrire à l’administration, sans stress</h1>
    <LayoutBaseMenuGroup>
        <LayoutBaseMenuItem
            v-for="modele in MODELES_MAIL"
            :key="modele.slug"
            icon="/icons/menu/mail.svg"
            :label="modele.nom"
            :to="`/modeles-mail/${modele.slug}`"
        />
    </LayoutBaseMenuGroup>
</template>
