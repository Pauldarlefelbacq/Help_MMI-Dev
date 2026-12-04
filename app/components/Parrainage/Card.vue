<script setup lang="ts">
interface Props {
    parrain: Parrain
}
const props = defineProps<Props>()

const initials = computed(() => initiales(props.parrain))
</script>

<template>
    <article class="flex w-full flex-col gap-3 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <div class="flex items-center gap-3">
            <span class="flex size-[52px] shrink-0 items-center justify-center rounded-l bg-mint-weak text-base font-semibold text-mint-strong" aria-hidden="true">
                {{ initials }}
            </span>
            <div class="flex min-w-0 flex-1 flex-col gap-[2px]">
                <div class="flex flex-wrap items-center gap-[6px]">
                    <h3 class="text-prune">{{ parrain.prenom }} {{ parrain.nom.charAt(0) }}.</h3>
                    <span
                        class="rounded-full px-[10px] py-1 text-xs font-semibold"
                        :class="parrain.disponible ? 'bg-mint-weak text-mint-strong' : 'bg-background text-gris-600'"
                    >{{ parrain.disponible ? 'Disponible' : 'Complet' }}</span>
                </div>
                <p class="body text-gris-600">
                    BUT {{ parrain.anneeEtude }}<template v-if="parrain.specialite"> · {{ parrain.specialite }}</template>
                </p>
            </div>
        </div>

        <ul v-if="parrain.matieres.length" class="flex flex-wrap gap-[6px]">
            <li v-for="matiere in parrain.matieres" :key="matiere" class="rounded-full bg-violet-100 px-[10px] py-1 text-xs font-semibold text-violet-700">
                {{ matiere }}
            </li>
        </ul>

        <p v-if="parrain.presentation" class="body rounded-m bg-background px-3 py-[10px] text-prune">« {{ parrain.presentation }} »</p>

        <div class="flex gap-[10px]">
            <LayoutBaseButton :to="`/parrainage/parrains/${parrain.id}`" variant="secondary">Profil</LayoutBaseButton>
            <LayoutBaseButton v-if="parrain.disponible" :to="`/parrainage/demande?parrain=${parrain.id}`" arrow>
                Choisir {{ parrain.prenom }}
            </LayoutBaseButton>
        </div>
    </article>
</template>
