<script setup lang="ts">
import type { Iut } from '~/types/types'

definePageMeta({ layout: 'auth', middleware: 'auth' })
useSeoMeta({ title: 'Mon profil · HelpMMI' })

const api = useApi()
const { user, logout } = useAuth()

// Nom de l'IUT (le profil ne contient que son identifiant)
const { data: iut } = await useAsyncData(
    'profil-iut',
    () => user.value?.idIut ? api<Iut>(`/api/iuts/${user.value.idIut}`) : Promise.resolve(null),
    { watch: [() => user.value?.idIut] },
)

const items = computed(() => {
    if (!user.value) return []
    const u = user.value
    return [
        { label: 'Email', value: u.mail },
        { label: 'Année d’étude', value: [1, 2, 3].includes(u.anneeEtude) ? `BUT ${u.anneeEtude}` : 'Non renseignée' },
        { label: 'Spécialité', value: u.specialite ?? 'Non renseignée' },
        { label: 'IUT', value: iut.value?.nom ?? 'Non renseigné' },
        {
            label: 'Membre depuis le',
            value: new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date(u.dateCreation)),
        },
    ]
})

const logoutError = ref('')
const loggingOut = ref(false)

async function onLogout() {
    logoutError.value = ''
    loggingOut.value = true
    try {
        await logout()
        await navigateTo('/auth/login', { replace: true })
    }
    catch (err) {
        logoutError.value = parseApiError(err).message
    }
    finally {
        loggingOut.value = false
    }
}
</script>

<template>
    <LayoutHeader title="Mon profil" back-to="/" />

    <template v-if="user">
        <LayoutBaseIntroCard
            :eyebrow="user.isAdmin ? 'Administrateur·rice' : 'Ton espace'"
            :title="`${user.prenom} ${user.nom}`"
            text="Retrouve ici les informations de ton compte."
            image="/images/etudiante-casque.png"
        />

        <LayoutBaseInfoList :items="items" />

        <FormAlert v-if="logoutError">{{ logoutError }}</FormAlert>

        <LayoutBaseButton variant="secondary" :loading="loggingOut" @click="onLogout">
            Se déconnecter
        </LayoutBaseButton>
    </template>
</template>
