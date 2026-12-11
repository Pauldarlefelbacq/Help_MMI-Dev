<script setup lang="ts">
useSeoMeta({ title: 'Devenir parrain ou marraine · HelpMMI' })

const { user } = useAuth()
const eligible = computed(() => user.value ? peutEtreParrain(user.value.anneeEtude) : false)
</script>

<template>
    <LayoutHeader title="Devenir parrain ou marraine" back-to="/parrainage" />

    <section class="flex flex-col gap-2 rounded-l bg-yellow-weak p-5">
        <span class="text-xs font-semibold uppercase text-yellow-strong">BUT 2 et BUT 3</span>
        <h1 class="text-prune">Aide un·e BUT 1 à réussir ses cours</h1>
        <p class="body text-prune">1 h par mois environ, un vrai plus sur ton CV, et une attestation d’engagement étudiant.</p>
    </section>

    <template v-if="eligible">
        <LayoutBaseCheckList :items="['Tu es en BUT 2 ou 3 : tu peux déjà recevoir des demandes', 'Les BUT 1 t’envoient une demande depuis l’app', 'Tu as 48 h pour l’accepter dans « Mes parrainages »']" />
        <LayoutBaseButton to="/parrainage" arrow>Voir les demandes reçues</LayoutBaseButton>
    </template>
    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/etoile.svg"
        title="Pas encore possible"
        text="Tu pourras devenir parrain ou marraine à partir du BUT 2."
    />

    <NuxtLink to="/parrainage/charte" class="mx-auto no-underline hover:underline">Lire la charte du parrainage</NuxtLink>
</template>
