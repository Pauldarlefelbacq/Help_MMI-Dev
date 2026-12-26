<script setup lang="ts">
import type { TextContent } from '~/types/types'

useSeoMeta({ title: 'Mes favoris · HelpMMI' })

const { fetchFavoris, retirer } = useFavoris()
const { data, status, refresh } = await useAsyncData('mes-favoris', () => fetchFavoris())

const busy = ref<number | null>(null)
const errorMessage = ref('')

async function onToggle(contenu: TextContent) {
    errorMessage.value = ''
    busy.value = contenu.id
    try {
        await retirer(contenu.id)
        await refresh()
    }
    catch (err) {
        errorMessage.value = parseApiError(err, { 404: 'Ce contenu n’existe plus.' }).message
    }
    finally {
        busy.value = null
    }
}
</script>

<template>
    <LayoutHeader title="Mes favoris" back-to="/profil" />
    <p class="body -mt-2 text-gris-600">Tout ce qui compte pour toi, au même endroit.</p>

    <NuxtLink to="/favoris/livret" class="body no-underline hover:underline">Mes chapitres du livret</NuxtLink>

    <FormAlert v-if="errorMessage">{{ errorMessage }}</FormAlert>

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger tes favoris. Réessaie plus tard.</FormAlert>
    <template v-else-if="data?.items.length">
        <p class="text-xs font-semibold uppercase text-gris-600">{{ data.total }} favori{{ data.total > 1 ? 's' : '' }}</p>
        <ContenuCard
            v-for="contenu in data.items"
            :key="contenu.id"
            :contenu="contenu"
            :busy="busy === contenu.id"
            @toggle-favorite="onToggle"
        />
    </template>
    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/etoile.svg"
        title="Aucun favori pour l’instant"
        text="Touche le cœur sur une fiche pour la retrouver ici."
    >
        <NuxtLink to="/explorer" class="no-underline hover:underline">Explorer les aides</NuxtLink>
    </LayoutBaseEmptyState>
</template>
