<script setup lang="ts">
import type { Aide } from '~/types/types'

const route = useRoute()
const id = Number(route.params.id)
const { lire } = useAideHorsLigne()

const aide = ref<Aide | null>(null)
const charge = ref(false)
onMounted(() => {
    aide.value = lire(id)
    charge.value = true
})

useSeoMeta({ title: 'Fiche hors ligne · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Fiche hors ligne" back-to="/aides" />

    <p v-if="!charge" class="body text-gris-600">Chargement…</p>
    <template v-else-if="aide">
        <p class="body rounded-l bg-yellow-weak p-4 text-prune">Copie enregistrée sur ton téléphone : les informations ont pu changer.</p>
        <h1 class="text-prune">{{ aide.nom }}</h1>
        <p class="body text-gris-600">{{ aide.organisme }}</p>
        <dl class="grid grid-cols-3 items-start gap-[10px]">
            <AideInfoTile label="Pour qui" :value="aide.pourQui" />
            <AideInfoTile label="Délai" :value="aide.delai" tone="mint" />
            <AideInfoTile label="Montant" :value="aide.montant" tone="yellow" />
        </dl>
        <LayoutBaseStepsList v-if="aide.etapes.length" :items="aide.etapes.map(e => ({ text: e.contenu }))" />
        <p v-if="aide.aSavoir" class="body whitespace-pre-line text-prune">{{ aide.aSavoir }}</p>
    </template>
    <LayoutBaseEmptyState v-else icon="/icons/menu/etoile.svg" title="Pas de copie enregistrée" text="Ouvre la fiche une fois avec du réseau pour la retrouver ici." />
</template>
