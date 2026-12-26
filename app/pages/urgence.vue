<script setup lang="ts">
useSeoMeta({ title: 'Urgence – SOS · HelpMMI' })

const situations = [
    { to: '#ecoute', title: 'Je ne vais pas bien', icon: '/icons/besoins/stress.svg', tone: 'mint' },
    { to: '/aides', title: 'Je n’ai plus de logement', icon: '/icons/besoins/logement.svg', tone: 'violet' },
    { to: '/aides', title: 'Je n’ai plus d’argent', icon: '/icons/besoins/finances.svg', tone: 'yellow' },
    { to: '#ecoute', title: 'J’ai subi des violences', icon: '/icons/besoins/urgence.svg', tone: 'corail' },
] as const
</script>

<template>
    <!-- Bandeau pleine largeur : sort des marges du layout -->
    <header class="-mx-5 -mt-4 flex flex-col gap-4 rounded-b-xl bg-corail-strong px-5 pb-7 pt-4">
        <LayoutBaseButtonIcon icon="/icons/retour.svg" label="Retour à l’accueil" to="/" />
        <h1 class="text-white">Besoin d’aide maintenant ?</h1>
        <p class="text-white">Tu n’es pas seul·e. Dis-nous ce qui se passe, on te dit qui contacter.</p>
        <div class="grid grid-cols-2 gap-[10px]">
            <UrgenceNumero v-for="n in NUMEROS_VITAUX" :key="n.numero" v-bind="n" />
        </div>
    </header>

    <section class="flex flex-col gap-3" aria-labelledby="arrive">
        <div>
            <h2 id="arrive" class="text-prune">Ce qui m’arrive</h2>
            <p class="body text-gris-600">Choisis, on te guide</p>
        </div>
        <div class="grid grid-cols-2 gap-[10px]">
            <UrgenceSituation v-for="s in situations" :key="s.title" v-bind="s" />
        </div>
    </section>

    <section id="ecoute" class="flex scroll-mt-4 flex-col gap-3" aria-labelledby="ecoute-titre">
        <div>
            <h2 id="ecoute-titre" class="text-prune">Des écoutes pour toi</h2>
            <p class="body text-gris-600">Gratuites et confidentielles</p>
        </div>
        <UrgenceNumero v-for="n in NUMEROS_ECOUTE" :key="n.numero" v-bind="n" />
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="campus">
        <h2 id="campus" class="text-prune">Sur ton campus</h2>
        <ul class="rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <LayoutBaseMenuItem to="/contacts" icon="/icons/menu/bouclier.svg" tone="mint" label="Service de santé étudiante" description="Médecin, infirmière, psy · sur rendez-vous" />
            <LayoutBaseMenuItem to="/contacts" icon="/icons/menu/profil.svg" label="Assistant·e social·e du CROUS" description="Aide d’urgence, logement, budget" />
        </ul>
    </section>
</template>
