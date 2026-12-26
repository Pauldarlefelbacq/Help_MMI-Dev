<script setup lang="ts">
/** Champ de recherche : la validation ouvre la page des résultats. */
const model = defineModel<string>({ default: '' })

async function chercher() {
    const q = model.value.trim()
    if (q) await navigateTo({ path: '/recherche/resultats', query: { q } })
}
</script>

<template>
    <form role="search" class="min-w-0 flex-1" @submit.prevent="chercher">
        <LayoutBaseSearch v-model="model" label="Rechercher une aide ou un service" placeholder="Rechercher un besoin, une aide…" />
    </form>
</template>
