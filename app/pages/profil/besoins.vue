<script setup lang="ts">
useSeoMeta({ title: 'Mes besoins · HelpMMI' })

const preferences = usePreferences()
</script>

<template>
    <LayoutHeader title="Mes besoins" back-to="/profil" />

    <fieldset class="flex flex-col">
        <legend class="mb-[18px] flex flex-col gap-1">
            <h2 class="text-prune">Qu’est-ce qui t’amène aujourd’hui ?</h2>
            <span class="body text-gris-600">Choisis tout ce qui te concerne. On te montrera d’abord ces aides.</span>
        </legend>
        <div class="grid grid-cols-2 gap-[10px]">
            <FormCheckCard
                v-for="besoin in BESOINS"
                :key="besoin.value"
                v-model="preferences.besoins"
                name="besoins"
                :value="besoin.value"
                :label="besoin.label"
                :icon="besoin.icon"
            />
        </div>
    </fieldset>

    <p class="body text-center text-gris-600" aria-live="polite">
        {{ preferences.besoins.length }} besoin{{ preferences.besoins.length > 1 ? 's' : '' }} sélectionné{{ preferences.besoins.length > 1 ? 's' : '' }} · enregistré sur ce téléphone
    </p>

    <LayoutBaseButton to="/profil" arrow>Terminé</LayoutBaseButton>
</template>
