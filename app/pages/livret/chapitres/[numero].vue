<script setup lang="ts">
const route = useRoute()
const numero = Number(route.params.numero)

const { data: chapitres, status } = await useLivret().chapitres()
const { estFait, marquer } = useProgression('livret')

const chapitre = computed(() => chapitres.value[numero - 1])
const contenu = computed(() => chapitre.value && decouperContenu(chapitre.value.text))

useSeoMeta({ title: () => `${contenu.value?.titre ?? 'Chapitre'} · HelpMMI` })

async function terminer() {
    marquer(String(chapitre.value!.id), true)
    await navigateTo(numero < chapitres.value.length ? `/livret/chapitres/${numero + 1}` : '/livret')
}
</script>

<template>
    <LayoutHeader :title="`Chapitre ${numero}`" back-to="/livret" />

    <LayoutBaseSkeleton v-if="status === 'pending'" />
    <FormAlert v-else-if="status === 'error'">Impossible de charger ce chapitre. Réessaie plus tard.</FormAlert>
    <LayoutBaseEmptyState v-else-if="!contenu" icon="/icons/livret.svg" title="Chapitre introuvable" />
    <article v-else class="flex flex-col gap-3">
        <LayoutBaseProgressBar label="Chapitre" :value="numero" :max="chapitres.length" />
        <h1 class="text-prune">{{ contenu.titre }}</h1>
        <LayoutBaseListenButton :text="chapitre!.text" />
        <p v-for="(ligne, i) in contenu.lignes" :key="i" class="text-prune">{{ ligne }}</p>
        <p v-if="estFait(String(chapitre!.id))" class="body text-mint-strong">Chapitre lu</p>
        <LayoutBaseButton arrow @click="terminer">{{ numero < chapitres.length ? 'Lu, chapitre suivant' : 'Terminer le livret' }}</LayoutBaseButton>
    </article>
</template>
