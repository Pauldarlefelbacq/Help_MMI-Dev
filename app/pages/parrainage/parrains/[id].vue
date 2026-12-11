<script setup lang="ts">
useSeoMeta({ title: 'Profil du parrain · HelpMMI' })

const route = useRoute()
const { parrains } = useParrainage()

const parrain = computed(() => parrains.value.find(p => p.id === Number(route.params.id)) ?? null)
</script>

<template>
    <LayoutHeader title="Profil" back-to="/parrainage" />

    <template v-if="parrain">
        <section class="flex flex-col items-center gap-3 rounded-l bg-white p-6 text-center shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <span class="flex size-[88px] items-center justify-center rounded-xl bg-mint-weak text-xl font-semibold text-mint-strong" aria-hidden="true">
                {{ initiales(parrain) }}
            </span>
            <div class="flex flex-wrap items-center justify-center gap-2">
                <h1 class="text-prune">{{ parrain.prenom }} {{ parrain.nom }}</h1>
                <span
                    class="rounded-full px-[10px] py-1 text-xs font-semibold"
                    :class="parrain.disponible ? 'bg-mint-weak text-mint-strong' : 'bg-background text-gris-600'"
                >{{ parrain.disponible ? 'Disponible' : 'Complet' }}</span>
            </div>
            <p class="body text-gris-600">
                BUT {{ parrain.anneeEtude }}<template v-if="parrain.specialite"> · parcours {{ parrain.specialite }}</template>
            </p>
        </section>

        <section v-if="parrain.matieres.length" class="flex flex-col gap-3" aria-labelledby="matieres">
            <h2 id="matieres" class="text-prune">Peut t’aider en</h2>
            <ul class="flex flex-wrap gap-[6px]">
                <li v-for="matiere in parrain.matieres" :key="matiere" class="rounded-full bg-violet-100 px-[10px] py-1 text-xs font-semibold text-violet-700">
                    {{ matiere }}
                </li>
            </ul>
        </section>

        <section v-if="parrain.presentation" class="flex flex-col gap-3" aria-labelledby="a-propos">
            <h2 id="a-propos" class="text-prune">À propos</h2>
            <p class="text-prune">« {{ parrain.presentation }} »</p>
            <LayoutBaseListenButton :text="parrain.presentation" />
        </section>

        <LayoutBaseButton v-if="parrain.disponible" :to="`/parrainage/demande?parrain=${parrain.id}`" arrow>
            Choisir {{ parrain.prenom }}
        </LayoutBaseButton>
    </template>

    <LayoutBaseEmptyState
        v-else
        icon="/icons/menu/profil.svg"
        title="Profil indisponible"
        text="Les profils des parrains et marraines ne sont pas encore disponibles dans l’app."
    >
        <NuxtLink to="/parrainage" class="no-underline hover:underline">Retour au parrainage</NuxtLink>
    </LayoutBaseEmptyState>
</template>
