<script setup lang="ts">
useSeoMeta({ title: 'Carte du campus · HelpMMI' })

const { user } = useAuth()
const { iuts, parIut } = useContacts()

const { data: contacts, status } = await useAsyncData('carte-campus', async () => {
    const idIut = user.value?.idIut ?? (await iuts()).items[0]?.id
    return idIut ? parIut(idIut) : []
}, { default: () => [] })

const points = computed(() => contactsVersPoints(contacts.value))
</script>

<template>
    <LayoutHeader title="Carte du campus" back-to="/" />

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger la carte. Réessaie plus tard.</FormAlert>
    <template v-else>
        <CarteMap :points="points" show-labels label="Carte des services de l’IUT" class="h-[420px]" />
        <p class="body text-gris-600">Touche un point pour voir la fiche du service.</p>
        <NuxtLink to="/contacts" class="no-underline hover:underline">Voir tous les contacts</NuxtLink>
    </template>
</template>
