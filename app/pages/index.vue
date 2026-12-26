<script setup lang="ts">
useSeoMeta({ title: 'Accueil · HelpMMI' })

const { user } = useAuth()

const raccourcis = [
    { to: '/simulateur', title: 'Simulateur d’aides', text: '4 questions · 2 min', icon: '/icons/menu/etoile.svg', tone: 'violet' },
    { to: '/livret', title: 'Livret Lutile', text: 'Le guide de l’étudiant·e', icon: '/icons/menu/livret.svg', tone: 'yellow' },
    { to: '/carte-campus', title: 'Carte du campus', text: 'Points d’eau, repos…', icon: '/icons/menu/lieu.svg', tone: 'mint' },
    { to: '/contacts', title: 'Contacts utiles', text: 'IUT, UMLP, CROUS', icon: '/icons/menu/telephone.svg', tone: 'light' },
] as const

const { data: listes } = useLivret().checklists()
const { data: conseils } = useLivret().conseils()
const { aides, themeDe } = useAidesPourMoi()
const { estFait } = useProgression('checklists')

// Première check-list encore à terminer
const checklist = computed(() => listes.value
    .map((liste) => {
        const { titre, etapes } = decouperChecklist(liste.text)
        return { id: liste.id, titre, total: etapes.length, faites: etapes.filter(l => estFait(`${liste.id}:${l}`)).length }
    })
    .find(l => l.faites < l.total))

// Le conseil le plus récent
const conseil = computed(() => {
    const dernier = conseils.value.at(-1)
    return dernier && decouperContenu(dernier.text)
})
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

    <section v-if="checklist" class="flex flex-col gap-3" aria-labelledby="check-list">
        <h2 id="check-list" class="text-prune">Ta check-list</h2>
        <LivretLinkItem :to="`/checklists/${checklist.id}`" :title="checklist.titre" :subtitle="`${checklist.faites} / ${checklist.total} étapes`" />
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="aides-pour-toi">
        <h2 id="aides-pour-toi" class="text-prune">Aides pour toi</h2>
        <!-- Dépend des réponses gardées sur l'appareil -->
        <ClientOnly>
            <AideCard v-for="aide in aides.slice(0, 3)" :key="aide.id" :aide="aide" :theme="themeDe(aide.idCategorie)" />
            <NuxtLink v-if="!aides.length" to="/simulateur" class="body no-underline hover:underline">Réponds à 4 questions pour les voir</NuxtLink>
        </ClientOnly>
    </section>

    <section v-if="conseil" class="flex flex-col gap-2 rounded-l bg-yellow-weak p-4" aria-labelledby="conseil">
        <h2 id="conseil" class="text-prune">Conseil de la semaine</h2>
        <p class="font-semibold text-prune">{{ conseil.titre }}</p>
        <p v-for="(ligne, i) in conseil.lignes" :key="i" class="body text-prune">{{ ligne }}</p>
    </section>
</template>
