<script setup lang="ts">
useSeoMeta({ title: 'Explorer · HelpMMI' })

const recherche = ref('')
const urgences = [
    { label: 'Problème d’argent', to: '/themes/argent' },
    { label: 'Plus de logement', to: '/themes/logement' },
    { label: 'Ça ne va pas', to: '/urgence' },
]
</script>

<template>
    <!-- Bandeau pleine largeur : sort des marges du layout -->
    <header class="-mx-5 -mt-4 flex flex-col gap-3 rounded-b-xl bg-violet px-5 pb-6 pt-8">
        <p class="text-xs font-semibold uppercase text-violet-100">Toutes les ressources</p>
        <h1 class="text-white">Comment peut-on t’aider aujourd’hui ?</h1>
        <RechercheForm v-model="recherche" />
    </header>

    <section class="flex flex-col gap-3 rounded-l bg-corail-weak p-4" aria-labelledby="urgent">
        <h2 id="urgent" class="text-prune">C’est urgent ?</h2>
        <RechercheChips :items="urgences" />
    </section>

    <ul class="rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <LayoutBaseMenuItem to="/aides" icon="/icons/menu/etoile.svg" label="Fiches aides" description="Toutes les aides de ton IUT" />
        <LayoutBaseMenuItem to="/contacts" icon="/icons/menu/profil.svg" label="Annuaire des contacts" description="IUT, université, CROUS" tone="mint" />
        <LayoutBaseMenuItem to="/modeles-mail" icon="/icons/menu/mail.svg" label="Modèles de mail" description="Pour ne pas bloquer devant la page blanche" tone="yellow" />
    </ul>

    <section class="flex flex-col gap-3" aria-labelledby="themes">
        <h2 id="themes" class="text-prune">Explore par thème</h2>
        <div class="grid grid-cols-2 gap-[10px]">
            <ExplorerThemeCard v-for="theme in THEMES" :key="theme.slug" v-bind="theme" />
        </div>
    </section>
</template>
