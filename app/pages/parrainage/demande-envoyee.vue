<script setup lang="ts">
useSeoMeta({ title: 'Demande envoyée · HelpMMI' })

const route = useRoute()
const prenom = computed(() => typeof route.query.prenom === 'string' ? route.query.prenom : null)
</script>

<template>
    <div class="flex flex-col items-center gap-[10px] pt-6 text-center">
        <img src="/images/groupe-entraide.png" alt="" class="h-[180px] w-auto object-contain">
        <h1 class="text-prune">Demande envoyée{{ prenom ? ` à ${prenom}` : '' }} !</h1>
        <p class="leading-[22px] text-gris-600">
            Ton parrain a 48 h pour répondre. Suis sa réponse dans « Mes parrainages ».
        </p>
    </div>

    <LayoutBaseCheckList :items="['Sans réponse sous 48 h, la demande est supprimée : tu pourras en envoyer une autre', 'Pense à préparer ton TP et tes questions']" />

    <LayoutBaseButton to="/parrainage" arrow>Voir mes parrainages</LayoutBaseButton>
    <LayoutBaseButton to="/" variant="secondary">Retour à l’accueil</LayoutBaseButton>
</template>
