<script setup lang="ts">
const TOTAL = 4
const route = useRoute()
const numero = computed(() => Number(route.params.numero))

definePageMeta({
    // Comme la maquette : pas de barre d'onglets pendant le questionnaire
    layout: 'auth',
    validate: route => ['1', '2', '3', '4'].includes(String(route.params.numero)),
})
useSeoMeta({ title: 'Simulateur d’aides · HelpMMI' })

const { reponses } = useSimulateur()

const { aides } = useAidesPourMoi()

/** On ne passe à la suite qu'une fois la question répondue. */
const repondu = computed(() => [
    reponses.value.situation,
    reponses.value.logement,
    reponses.value.preoccupations.length,
    reponses.value.boursier,
][numero.value - 1])

const suivant = () => navigateTo(numero.value < TOTAL ? `/simulateur/etape/${numero.value + 1}` : '/simulateur/resultats')
</script>

<template>
    <LayoutHeader title="Simulateur d’aides" :back-to="numero > 1 ? `/simulateur/etape/${numero - 1}` : '/'" />
    <FormSteps :current="numero" :total="TOTAL" />
    <p class="body -mt-2 text-right text-gris-600">≈ {{ (TOTAL - numero + 1) * 30 }} s</p>

    <form class="flex flex-col gap-4" @submit.prevent="suivant">
        <SimulateurQuestion v-if="numero === 1" titre="Quelle est ta situation cette année ?" aide="4 questions rapides, aucune donnée n’est partagée.">
            <FormRadioCard v-for="choix in SITUATIONS_SIMULATEUR" :key="choix.value" v-model="reponses.situation" name="situation" v-bind="choix" />
        </SimulateurQuestion>

        <SimulateurQuestion v-else-if="numero === 2" titre="Où est-ce que tu vis cette année ?" aide="Ça nous aide à trouver les aides logement.">
            <FormRadioCard v-for="choix in LOGEMENTS" :key="choix.value" v-model="reponses.logement" name="logement" v-bind="choix" />
        </SimulateurQuestion>

        <SimulateurQuestion v-else-if="numero === 3" titre="Qu’est-ce qui te préoccupe en ce moment ?" aide="Plusieurs réponses possibles.">
            <FormCheckRow v-for="choix in PREOCCUPATIONS" :key="choix.value" v-model="reponses.preoccupations" name="preoccupations" v-bind="choix" />
        </SimulateurQuestion>

        <template v-else>
            <SimulateurQuestion titre="Côté budget, où en es-tu ?" aide="Es-tu boursier·e du CROUS ?">
                <div class="flex gap-2">
                    <FormRadioCard v-for="choix in BOURSIER" :key="choix.value" v-model="reponses.boursier" name="boursier" variant="tile" v-bind="choix" />
                </div>
            </SimulateurQuestion>
            <FormRange v-model="reponses.ressources" label="Tes ressources par mois" :min="0" :max="1500" :step="50" unit="€" min-label="0 €" max-label="1 500 € et +" />
            <p class="body text-gris-600">Tes réponses restent sur ton téléphone.</p>
        </template>

        <SimulateurCompteur v-if="numero > 1 && aides.length" :noms="aides.map(a => a.nom)" />

        <div class="flex gap-2">
            <NuxtLink v-if="numero > 1" :to="`/simulateur/etape/${numero - 1}`" class="flex flex-1 items-center justify-center rounded-l border border-gris-300 bg-white font-semibold text-violet no-underline hover:no-underline">Retour</NuxtLink>
            <div class="flex-1">
                <LayoutBaseButton type="submit" arrow :disabled="!repondu">{{ numero < TOTAL ? 'Continuer' : 'Voir mes aides' }}</LayoutBaseButton>
            </div>
        </div>
    </form>
</template>
