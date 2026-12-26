<script setup lang="ts">
useSeoMeta({ title: 'Contacts favoris · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Mes favoris" back-to="/profil" />
    <FavorisOnglets />
    <!-- L'API n'a pas de route pour cet écran -->
    <LayoutBaseEmptyState icon="/icons/menu/telephone.svg" title="Bientôt disponible" text="Les contacts ne peuvent pas encore être mis en favori.">
        <NuxtLink to="/contacts" class="no-underline hover:underline">Voir les contacts</NuxtLink>
    </LayoutBaseEmptyState>
</template>
