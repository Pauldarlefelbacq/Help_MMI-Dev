<script setup lang="ts">
// Le slug est l'identifiant du contenu.
const route = useRoute()

const { data: listes, status } = await useLivret().checklists()
const { estFait, marquer } = useProgression('checklists')

const liste = computed(() => listes.value.find(l => l.id === Number(route.params.slug)))
const contenu = computed(() => liste.value && decouperChecklist(liste.value.text))
const cle = (ligne: string) => `${liste.value!.id}:${ligne}`
const faites = computed(() => contenu.value?.etapes.filter(l => estFait(cle(l))).length ?? 0)

useSeoMeta({ title: () => `${contenu.value?.titre ?? 'Check-list'} · HelpMMI` })
</script>

<template>
    <LayoutHeader title="Check-list" back-to="/checklists" />

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger cette check-list. Réessaie plus tard.</FormAlert>
    <LayoutBaseEmptyState v-else-if="!contenu" icon="/icons/menu/valider.svg" title="Check-list introuvable" />
    <template v-else>
        <h1 class="text-prune">{{ contenu.titre }}</h1>
        <ChecklistSummary :faites="faites" :total="contenu.etapes.length" />
        <section v-for="(groupe, i) in contenu.groupes" :key="i" class="flex flex-col gap-2">
            <h2 v-if="groupe.titre" class="text-xs font-semibold uppercase text-gris-600">{{ groupe.titre }}</h2>
            <ul class="flex flex-col gap-3 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
                <li v-for="ligne in groupe.etapes" :key="ligne">
                    <ChecklistItem :label="ligne" :model-value="estFait(cle(ligne))" @update:model-value="marquer(cle(ligne), $event)" />
                </li>
            </ul>
        </section>
    </template>
</template>
