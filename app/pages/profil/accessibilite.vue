<script setup lang="ts">
useSeoMeta({ title: 'Accessibilité & lecture · HelpMMI' })

const preferences = usePreferences()

const polices: { value: Preferences['police'], label: string, description: string }[] = [
    { value: 'lexend', label: 'Lexend (recommandée)', description: 'Conçue pour la fluidité de lecture' },
    { value: 'systeme', label: 'Police du système', description: 'Celle de ton téléphone' },
    { value: 'opendyslexic', label: 'OpenDyslexic', description: 'Certains la préfèrent, les études sont partagées : à toi de tester' },
]

const apercu = {
    titre: 'Aide au logement (APL)',
    texte: 'Une aide de la CAF versée chaque mois pour baisser ton loyer.',
}

const isDefault = computed(() => {
    const d = defaultPreferences()
    const p = preferences.value
    return p.lectureFacilitee === d.lectureFacilitee
        && p.contrasteRenforce === d.contrasteRenforce
        && p.lectureVoixHaute === d.lectureVoixHaute
        && p.reduireAnimations === d.reduireAnimations
        && p.tailleTexte === d.tailleTexte
        && p.police === d.police
})

function reset() {
    const d = defaultPreferences()
    Object.assign(preferences.value, {
        lectureFacilitee: d.lectureFacilitee,
        contrasteRenforce: d.contrasteRenforce,
        lectureVoixHaute: d.lectureVoixHaute,
        reduireAnimations: d.reduireAnimations,
        tailleTexte: d.tailleTexte,
        police: d.police,
    })
}
</script>

<template>
    <LayoutHeader title="Accessibilité & lecture" back-to="/profil" />

    <!-- Aperçu en direct : chaque réglage s'applique immédiatement à toute l'app -->
    <section class="flex w-full flex-col gap-[10px] rounded-l border-2 border-violet-100 bg-white p-[18px]" aria-labelledby="apercu-titre" aria-live="polite">
        <span class="text-xs font-semibold uppercase text-violet">Aperçu</span>
        <h2 id="apercu-titre" class="text-prune">{{ apercu.titre }}</h2>
        <p class="text-prune">{{ apercu.texte }}</p>
        <LayoutBaseListenButton :text="`${apercu.titre}. ${apercu.texte}`" />
    </section>

    <FormRange
        v-model="preferences.tailleTexte"
        label="Taille du texte"
        :min="TAILLE_TEXTE.min"
        :max="TAILLE_TEXTE.max"
        :step="TAILLE_TEXTE.pas"
        unit="%"
    />

    <div class="flex w-full flex-col rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <FormSwitch
            v-model="preferences.lectureFacilitee"
            label="Lecture facilitée"
            description="Espacement des lettres et des lignes renforcé (dyslexie)"
        />
        <FormSwitch
            v-model="preferences.contrasteRenforce"
            label="Contraste renforcé"
            description="Textes plus foncés, contours visibles (malvoyance)"
        />
        <FormSwitch
            v-model="preferences.lectureVoixHaute"
            label="Lecture à voix haute"
            description="Un bouton « Écouter » sur chaque fiche"
        />
        <FormSwitch
            v-model="preferences.reduireAnimations"
            label="Réduire les animations"
            description="Moins de mouvements à l’écran"
        />
    </div>

    <fieldset class="flex flex-col gap-[10px]">
        <legend class="mb-[18px] text-xs font-semibold uppercase text-gris-600">Police de lecture</legend>
        <FormRadioCard
            v-for="police in polices"
            :key="police.value"
            v-model="preferences.police"
            name="police"
            :value="police.value"
            :label="police.label"
            :description="police.description"
        />
    </fieldset>

    <LayoutBaseButton variant="secondary" :disabled="isDefault" @click="reset">
        Rétablir les réglages par défaut
    </LayoutBaseButton>

    <p class="body text-gris-600">Ces réglages s’appliquent à toute l’application et restent enregistrés sur ce téléphone.</p>
</template>
