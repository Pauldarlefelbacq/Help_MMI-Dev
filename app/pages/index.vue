<script setup lang="ts">
useSeoMeta({ title: 'Accueil · HelpMMI' })

const { user } = useAuth()

const raccourcis = [
    { to: '/simulateur', title: 'Simulateur d’aides', text: '4 questions · 2 min', icon: '/icons/menu/etoile.svg', tone: 'violet' },
    { to: '/livret', title: 'Livret Lutile', text: 'Le guide de l’étudiant·e', icon: '/icons/menu/livret.svg', tone: 'yellow' },
    { to: '/carte-campus', title: 'Carte du campus', text: 'Points d’eau, repos…', icon: '/icons/menu/lieu.svg', tone: 'mint' },
    { to: '/contacts', title: 'Contacts utiles', text: 'IUT, UMLP, CROUS', icon: '/icons/menu/telephone.svg', tone: 'light' },
] as const
</script>

<template>
    <AccueilHero :user="user" />

    <section class="flex flex-col gap-3" aria-labelledby="acces-rapide">
        <div>
            <h2 id="acces-rapide" class="text-prune">Accès rapide</h2>
            <p class="body text-gris-600">Tout ce qu’il te faut, en un geste</p>
        </div>
        <div class="grid grid-cols-2 gap-[10px]">
            <AccueilQuickCard v-for="r in raccourcis" :key="r.to" v-bind="r" />
        </div>
    </section>
</template>
