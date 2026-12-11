<script setup lang="ts">
useSeoMeta({ title: 'Mes données & confidentialité · HelpMMI' })

const { user } = useAuth()
const preferences = usePreferences()
const message = ref('')

// Sans consentement, on n'enregistre plus la situation (donnée sensible)
watch(() => preferences.value.aidesPersonnalisees, (active) => {
    if (!active) preferences.value.situation = []
})

/** Télécharge un fichier JSON avec le compte et les préférences enregistrées. */
function exportData() {
    const data = {
        exporteLe: new Date().toISOString(),
        compte: user.value,
        preferences: preferences.value,
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'helpmmi-mes-donnees.json'
    link.click()
    URL.revokeObjectURL(url)
    message.value = 'Tes données ont été téléchargées.'
}

function eraseLocalData() {
    if (!window.confirm('Effacer ta situation, tes besoins et tes réglages de ce téléphone ? Ton compte n’est pas supprimé.')) return
    preferences.value = defaultPreferences()
    message.value = 'Tes préférences ont été effacées de ce téléphone.'
}
</script>

<template>
    <LayoutHeader title="Mes données" back-to="/profil" />

    <div class="flex flex-col items-center gap-[10px] text-center">
        <span class="flex size-[72px] items-center justify-center rounded-l bg-violet-50">
            <img src="/icons/bouclier.svg" alt="" class="size-9">
        </span>
        <h1 class="text-prune">Tes données t’appartiennent</h1>
        <p class="leading-[22px] text-gris-600">Tu choisis ce que tu partages, et tu peux changer d’avis à tout moment.</p>
    </div>

    <div class="flex w-full flex-col rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <FormSwitch label="Ton compte" description="Nom, email universitaire : pour te connecter et sauvegarder tes favoris." locked />
        <FormSwitch
            v-model="preferences.aidesPersonnalisees"
            label="Aides personnalisées"
            description="Ta situation pour te proposer les bonnes aides. Reste sur ton téléphone."
        />
        <FormSwitch v-model="preferences.notifications" label="Notifications" description="Dates limites, nouvelles aides, événements du campus." />
        <FormSwitch v-model="preferences.statistiques" label="Statistiques anonymes" description="Nous aider à améliorer l’app, sans jamais t’identifier." />
    </div>

    <LayoutBaseCheckList :items="ENGAGEMENTS" />

    <FormAlert v-if="message" variant="success">{{ message }}</FormAlert>

    <LayoutBaseMenuGroup title="Mes droits">
        <LayoutBaseMenuItem icon="/icons/menu/telecharger.svg" label="Télécharger mes données" description="Fichier JSON : compte et préférences" @click="exportData" />
        <LayoutBaseMenuItem icon="/icons/menu/signaler.svg" tone="corail" label="Effacer mes préférences" description="Situation, besoins et réglages de ce téléphone" @click="eraseLocalData" />
        <LayoutBaseMenuItem to="/faq/poser-une-question" icon="/icons/menu/mail.svg" label="Supprimer mon compte" description="Fais ta demande à l’équipe HelpMMI" />
    </LayoutBaseMenuGroup>
</template>
