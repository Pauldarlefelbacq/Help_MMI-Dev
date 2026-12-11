<script setup lang="ts">
import type { Iut } from '~/types/types'

useSeoMeta({ title: 'Mes informations · HelpMMI' })

const api = useApi()
const { user } = useAuth()
const preferences = usePreferences()

const { data: iut } = await useAsyncData(
    'profil-iut',
    () => user.value?.idIut ? api<Iut>(`/api/iuts/${user.value.idIut}`) : Promise.resolve(null),
    { watch: [() => user.value?.idIut] },
)

const compte = computed(() => {
    if (!user.value) return []
    const u = user.value
    return [
        { label: 'Prénom', value: u.prenom },
        { label: 'Nom', value: u.nom },
        { label: 'Email universitaire', value: u.mail },
        { label: 'Année d’étude', value: anneeLabel(u.anneeEtude) ?? 'Non renseignée' },
        { label: 'Spécialité', value: u.specialite ?? 'Non renseignée' },
        { label: 'Site', value: iut.value?.nom ?? 'Non renseigné' },
        {
            label: 'Membre depuis le',
            value: new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date(u.dateCreation)),
        },
    ]
})
</script>

<template>
    <LayoutHeader title="Mes informations" back-to="/profil" />

    <section class="flex flex-col gap-3" aria-labelledby="compte-titre">
        <h2 id="compte-titre" class="text-prune">Ton compte</h2>
        <LayoutBaseInfoList :items="compte" />
        <p class="body text-gris-600">
            Ces informations sont liées à ton compte HelpMMI et ne peuvent pas encore être modifiées depuis l’app.
        </p>
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="situation-titre">
        <div class="flex flex-col gap-1">
            <h2 id="situation-titre" class="text-prune">Ta situation</h2>
            <p class="body text-gris-600">Plusieurs choix possibles. Enregistré uniquement sur ce téléphone.</p>
        </div>

        <fieldset v-if="preferences.aidesPersonnalisees" class="flex flex-wrap gap-2">
            <legend class="sr-only">Ta situation</legend>
            <FormChip
                v-for="situation in SITUATIONS"
                :key="situation"
                v-model="preferences.situation"
                name="situation"
                :value="situation"
                :label="situation"
            />
        </fieldset>
        <div v-else class="flex flex-col gap-3 rounded-l bg-violet-50 p-4">
            <p class="body text-prune">
                Tu as désactivé les aides personnalisées : ta situation n’est pas enregistrée.
            </p>
            <NuxtLink to="/profil/donnees" class="no-underline hover:underline">Modifier mes choix de confidentialité</NuxtLink>
        </div>
    </section>
</template>
