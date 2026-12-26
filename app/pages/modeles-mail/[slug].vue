<script setup lang="ts">
const route = useRoute()
const modele = computed(() => MODELES_MAIL.find(m => m.slug === route.params.slug))

const onglets = MODELES_MAIL.map(m => ({ label: m.nom, to: `/modeles-mail/${m.slug}` }))

definePageMeta({
    validate: route => MODELES_MAIL.some(m => m.slug === route.params.slug),
})
useSeoMeta({ title: () => `${modele.value?.nom ?? 'Modèle de mail'} · HelpMMI` })
</script>

<template>
    <LayoutHeader title="Modèle de mail" back-to="/modeles-mail" />
    <h1 class="text-prune">Écrire à l’administration, sans stress</h1>
    <LayoutBaseTabs label="Modèles de mail" :items="onglets" />
    <MailPreview v-if="modele" :key="modele.slug" v-bind="modele" />
    <MailRegles />
</template>
