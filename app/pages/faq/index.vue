<script setup lang="ts">
useSeoMeta({ title: 'Aide & FAQ · HelpMMI' })

const { questions } = useFaq()
const { data, status } = await useAsyncData('faq-questions', questions)

// L'API n'a pas de recherche sur les commentaires : on filtre la liste reçue
const recherche = ref('')
const visibles = computed(() => {
    const q = recherche.value.trim().toLowerCase()
    return (data.value?.items ?? []).filter(c => c.text.toLowerCase().includes(q))
})
</script>

<template>
    <LayoutHeader title="Aide & FAQ" back-to="/livret" />

    <LayoutBaseSearch v-model="recherche" label="Chercher une question" placeholder="Chercher une question…" />

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger la FAQ. Réessaie plus tard.</FormAlert>
    <template v-else-if="visibles.length">
        <FaqItem v-for="question in visibles" :key="question.id" :question="question" />
    </template>
    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/question.svg"
        :title="recherche ? 'Aucune question ne correspond' : 'Aucune question pour l’instant'"
        :text="recherche ? 'Essaie un autre mot, ou pose ta question.' : 'Sois la première personne à en poser une.'"
    />

    <LayoutBaseButton to="/faq/poser-une-question">Poser une question</LayoutBaseButton>
</template>
