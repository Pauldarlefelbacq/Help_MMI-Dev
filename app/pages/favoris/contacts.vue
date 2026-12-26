<script setup lang="ts">
useSeoMeta({ title: 'Favoris · contacts · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Favoris · contacts" back-to="/favoris" />
    <!-- L'API n'a pas de route pour cet écran -->
    <LayoutBaseEmptyState icon="/icons/menu/telephone.svg" title="Bientôt disponible" text="Les contacts ne peuvent pas encore être mis en favori.">
        <NuxtLink to="/contacts" class="no-underline hover:underline">Voir les contacts</NuxtLink>
    </LayoutBaseEmptyState>
</template>
