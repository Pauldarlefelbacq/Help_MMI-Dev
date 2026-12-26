<script setup lang="ts">
useSeoMeta({ title: 'Favoris du livret · HelpMMI' })

const { data: chapitres, status } = await useLivret().chapitres()
const favoris = computed(() => chapitres.value
    .map((c, i) => ({ ...decouperContenu(c.text), id: c.id, numero: i + 1, favori: c.isFavorite }))
    .filter(c => c.favori))
</script>

<template>
    <LayoutHeader title="Mes favoris" back-to="/profil" />
    <FavorisOnglets />

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger tes favoris. Réessaie plus tard.</FormAlert>
    <template v-else-if="favoris.length">
        <LivretLinkItem
            v-for="chapitre in favoris"
            :key="chapitre.id"
            :to="`/livret/chapitres/${chapitre.numero}`"
            :overline="`Chapitre ${chapitre.numero}`"
            :title="chapitre.titre"
        />
    </template>
    <LayoutBaseEmptyState v-else icon="/icons/livret.svg" title="Aucun chapitre en favori" text="Ajoute un chapitre à tes favoris pour le retrouver ici.">
        <NuxtLink to="/livret" class="no-underline hover:underline">Ouvrir le livret</NuxtLink>
    </LayoutBaseEmptyState>
</template>
