<script setup lang="ts">
useSeoMeta({ title: 'Ma check-list · HelpMMI' })

const { etapes, ajouter, retirer, garder } = useListePerso()
const faites = computed(() => etapes.value.filter(e => e.fait).length)
const nouvelle = ref('')

function valider() {
    ajouter(nouvelle.value)
    nouvelle.value = ''
}
</script>

<template>
    <LayoutHeader title="Ma check-list" back-to="/checklists" />
    <ChecklistSummary v-if="etapes.length" :faites="faites" :total="etapes.length" />

    <ul v-if="etapes.length" class="flex flex-col gap-3 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <li v-for="etape in etapes" :key="etape.texte" class="flex items-center justify-between gap-3">
            <ChecklistItem v-model="etape.fait" :label="etape.texte" @update:model-value="garder" />
            <button type="button" class="body cursor-pointer text-gris-600" :aria-label="`Retirer ${etape.texte}`" @click="retirer(etape.texte)">Retirer</button>
        </li>
    </ul>

    <form class="flex flex-col gap-3" @submit.prevent="valider">
        <FormField v-model="nouvelle" name="etape" label="Nouvelle étape" placeholder="Acheter mon matériel…" />
        <LayoutBaseButton type="submit" :disabled="!nouvelle.trim()">Ajouter</LayoutBaseButton>
    </form>
</template>
