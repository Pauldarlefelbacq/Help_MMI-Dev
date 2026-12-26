<script setup lang="ts">
const route = useRoute()
const modele = computed(() => MODELES_MAIL.find(m => m.slug === route.params.slug))

definePageMeta({
    validate: route => MODELES_MAIL.some(m => m.slug === route.params.slug),
})
useSeoMeta({ title: () => `${modele.value?.nom ?? 'Modèle de mail'} · HelpMMI` })
</script>

<template>
    <LayoutHeader title="Modèle de mail" back-to="/modeles-mail" />
    <h1 v-if="modele" class="text-prune">{{ modele.nom }}</h1>
    <MailPreview v-if="modele" :key="modele.slug" v-bind="modele" />
</template>
