<script setup lang="ts">
useSeoMeta({ title: 'Recherche · HelpMMI' })

const { recentes, effacer } = useRecherchesRecentes()
const recentesLiens = computed(() => recentes.value.map(q => ({ label: q, to: `/recherche/resultats?q=${encodeURIComponent(q)}` })))

const recherche = ref('')
const frequentes = ['Bourse', 'APL', 'CVEC', 'Job', 'Santé', 'Permis', 'Erasmus', 'Resto']
    .map(q => ({ label: q, to: `/recherche/resultats?q=${encodeURIComponent(q)}` }))
</script>

<template>
    <div class="flex items-center gap-3 pt-2">
        <LayoutBaseButtonIcon icon="/icons/retour.svg" label="Retour" to="/explorer" />
        <h1 class="sr-only">Recherche</h1>
        <RechercheForm v-model="recherche" />
    </div>

    <section v-if="recentes.length" class="flex flex-col gap-3" aria-labelledby="recentes">
        <div class="flex items-center justify-between">
            <h2 id="recentes" class="text-prune">Recherches récentes</h2>
            <button type="button" class="body cursor-pointer font-semibold text-violet" @click="effacer">Effacer</button>
        </div>
        <RechercheChips :items="recentesLiens" />
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="frequentes">
        <h2 id="frequentes" class="text-prune">Idées de recherche</h2>
        <RechercheChips :items="frequentes" />
    </section>

    <ul class="rounded-l bg-violet-50 px-4 py-1">
        <LayoutBaseMenuItem to="/faq" icon="/icons/menu/question.svg" label="Tu ne trouves pas ?" description="Consulte la FAQ ou pose ta question" />
    </ul>
</template>
