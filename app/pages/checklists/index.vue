<script setup lang="ts">
useSeoMeta({ title: 'Mes check-lists · HelpMMI' })

const { data: listes, status } = await useLivret().checklists()
const { estFait } = useProgression('checklists')

const resumes = computed(() => listes.value.map((liste) => {
    const { titre, etapes } = decouperChecklist(liste.text)
    const faites = etapes.filter(l => estFait(`${liste.id}:${l}`)).length
    return { id: liste.id, titre, faites, total: etapes.length }
}))

// En cours : la première commencée et pas terminée
const enCours = computed(() => resumes.value.find(l => l.faites > 0 && l.faites < l.total)?.id)
</script>

<template>
    <LayoutHeader title="Mes check-lists" back-to="/livret" />

    <LayoutBaseSkeleton v-if="status === 'pending'" />
    <FormAlert v-else-if="status === 'error'">Impossible de charger les check-lists. Réessaie plus tard.</FormAlert>
    <LayoutBaseEmptyState v-else-if="!resumes.length" icon="/icons/menu/valider.svg" title="Aucune check-list" text="Ton IUT n’en a pas encore publié." />
    <template v-else>
        <div>
            <h1 class="text-prune">Rien d’oublié à chaque étape</h1>
            <p class="body text-gris-600">Inscription, réinscription, stage, alternance : on coche ensemble.</p>
        </div>
        <ChecklistListCard
            v-for="liste in resumes"
            :key="liste.id"
            :to="`/checklists/${liste.id}`"
            :titre="liste.titre"
            :faites="liste.faites"
            :total="liste.total"
            :actif="liste.id === enCours"
        />
    </template>
    <NuxtLink to="/checklists/perso" class="body text-center font-semibold no-underline hover:underline">Créer ma propre check-list</NuxtLink>
</template>
