<script setup lang="ts">
const route = useRoute()
const numero = Number(route.params.numero)

const { data: chapitres, status, refresh } = await useLivret().chapitres()
const { ajouter, retirer } = useFavoris()
const { estFait, marquer } = useProgression('livret')

const chapitre = computed(() => chapitres.value[numero - 1])
const contenu = computed(() => chapitre.value && decouperContenu(chapitre.value.text))

useSeoMeta({ title: () => `${contenu.value?.titre ?? 'Chapitre'} · HelpMMI` })

const favoriEnCours = ref(false)
const erreurFavori = ref('')

async function basculerFavori() {
    erreurFavori.value = ''
    favoriEnCours.value = true
    try {
        await (chapitre.value!.isFavorite ? retirer : ajouter)(chapitre.value!.id)
        await refresh()
    }
    catch (err) {
        erreurFavori.value = parseApiError(err).message
    }
    finally {
        favoriEnCours.value = false
    }
}

async function terminer() {
    marquer(String(chapitre.value!.id), true)
    await navigateTo(numero < chapitres.value.length ? `/livret/chapitres/${numero + 1}` : '/livret')
}
</script>

<template>
    <LayoutHeader :title="`Chapitre ${numero}`" back-to="/livret" />

    <p v-if="status === 'pending' && !chapitres.length" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger ce chapitre. Réessaie plus tard.</FormAlert>
    <LayoutBaseEmptyState v-else-if="!contenu" icon="/icons/livret.svg" title="Chapitre introuvable" />
    <article v-else class="flex flex-col gap-3">
        <h1 class="text-prune">{{ contenu.titre }}</h1>
        <LayoutBaseListenButton :text="chapitre!.text" />
        <p v-for="(ligne, i) in contenu.lignes" :key="i" class="text-prune">{{ ligne }}</p>
        <p v-if="estFait(String(chapitre!.id))" class="body text-mint-strong">Chapitre lu</p>
        <FormAlert v-if="erreurFavori">{{ erreurFavori }}</FormAlert>
        <LayoutBaseButton variant="secondary" :loading="favoriEnCours" :aria-pressed="chapitre!.isFavorite" @click="basculerFavori">{{ chapitre!.isFavorite ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris' }}</LayoutBaseButton>
        <LayoutBaseButton arrow @click="terminer">{{ numero < chapitres.length ? 'Lu, chapitre suivant' : 'Terminer le livret' }}</LayoutBaseButton>
        <LivretSignalement :key="chapitre!.id" :id-contenu="chapitre!.id" />
    </article>
</template>
