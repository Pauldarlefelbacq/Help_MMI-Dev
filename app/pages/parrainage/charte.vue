<script setup lang="ts">
useSeoMeta({ title: 'Charte du parrainage · HelpMMI' })

const engagements = [
    { title: 'Bienveillance', text: 'Pas de jugement : toutes les questions sont légitimes.' },
    { title: 'Pédagogie', text: 'On explique, on ne fait pas le travail à la place du filleul.' },
    { title: 'Confidentialité', text: 'Ce qui se dit en séance reste entre vous.' },
    { title: 'Disponibilité', text: 'Au moins 1 h par mois, et une réponse sous 48 h.' },
    { title: 'Respect', text: 'Tout comportement inadapté peut être signalé au département.' },
]
</script>

<template>
    <LayoutHeader title="Charte du parrainage" back-to="/parrainage" />
    <h1 class="text-prune">5 engagements pour un parrainage qui marche</h1>
    <LayoutBaseStepsList :items="engagements" variant="cards" />
    <LayoutBaseListenButton :text="engagements.map(e => `${e.title}. ${e.text}`).join(' ')" />
</template>
