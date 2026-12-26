<script setup lang="ts">
useSeoMeta({ title: 'Mes check-lists · HelpMMI' })

const { data: listes, status } = await useLivret().checklists()
const { estFait } = useProgression('checklists')

const resumes = computed(() => listes.value.map((liste) => {
    const { titre, etapes } = decouperChecklist(liste.text)
    const faites = etapes.filter(l => estFait(`${liste.id}:${l}`)).length
    return { id: liste.id, titre, resume: `${faites} / ${etapes.length} étapes`, fini: etapes.length > 0 && faites === etapes.length }
}))
</script>

<template>
    <LayoutHeader title="Mes check-lists" back-to="/livret" />

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger les check-lists. Réessaie plus tard.</FormAlert>
    <LayoutBaseEmptyState v-else-if="!resumes.length" icon="/icons/menu/valider.svg" title="Aucune check-list" text="Ton IUT n’en a pas encore publié." />
    <template v-else>
        <LivretLinkItem
            v-for="liste in resumes"
            :key="liste.id"
            :to="`/checklists/${liste.id}`"
            :title="liste.titre"
            :subtitle="liste.resume"
            :done="liste.fini"
        />
    </template>
</template>
