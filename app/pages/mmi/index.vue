<script setup lang="ts">
import type { PageIut } from '~/types/types'

useSeoMeta({ title: 'Mon BUT MMI · HelpMMI' })

const api = useApi()
const { user } = useAuth()

const { data: iut } = await useAsyncData('mmi-iut', async () => {
    const page = await api<PageIut>('/api/iuts', { query: { pageSize: 100 } })
    return page.items.find(i => i.id === user.value?.idIut)?.nom ?? ''
})

const annee = computed(() => {
    const n = user.value?.anneeEtude ?? 0
    return n > 0 ? `BUT MMI · ${n === 1 ? '1re' : `${n}e`} année` : 'BUT MMI'
})

// S1 de septembre à janvier, S2 le reste de l'année
const mois = new Date().getMonth()
const courant = mois >= 8 || mois === 0 ? 1 : 2
const statut = (numero: number) => numero === courant ? 'En cours' : numero > courant ? 'Janv.' : 'Terminé'
</script>

<template>
    <MmiHero :surtitre="annee" titre="Mon BUT MMI" :sous-titre="iut" />

    <section class="flex flex-col gap-3" aria-labelledby="semestres">
        <MmiSectionTitle id="semestres" titre="Mes semestres" texte="Tes UE et tes ressources, semestre par semestre" />
        <div class="grid grid-cols-2 gap-2">
            <MmiSemesterTile
                v-for="numero in SEMESTRES"
                :key="numero"
                :numero="numero"
                :actif="numero === courant"
                :statut="statut(numero)"
                :detail="`${UE.length} UE · 30 ECTS`"
            />
        </div>
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="espaces">
        <MmiSectionTitle id="espaces" titre="Rester connecté·e" texte="Les espaces en ligne de ta promo" />
        <div class="grid grid-cols-2 gap-[10px]">
            <MmiSpaceCard
                v-for="espace in ESPACES"
                :key="espace.nom"
                :title="espace.nom"
                :description="espace.description"
                :icon="espace.icon"
                :tone="espace.tone"
                :to="espace.url"
            />
        </div>
    </section>

    <NuxtLink to="/mmi/ressources/logiciels" class="flex items-center gap-3 rounded-l bg-prune p-4 text-white no-underline hover:text-white hover:no-underline">
        <span class="flex size-10 items-center justify-center rounded-m bg-white text-violet">
            <MmiIcon src="/icons/menu/telecharger.svg" />
        </span>
        <span class="flex flex-1 flex-col">
            <span class="text-base font-semibold leading-[1.375rem]">Ressources</span>
            <span class="body font-normal">Les logiciels pour tes cours</span>
        </span>
        <MmiIcon src="/icons/menu/chevron.svg" />
    </NuxtLink>

    <section class="flex flex-col gap-3" aria-labelledby="competences">
        <MmiSectionTitle id="competences" :titre="`Les ${UE.length} compétences du BUT`" texte="Chaque UE correspond à une compétence" />
        <ul class="flex flex-col gap-4 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <li v-for="ue in UE" :key="ue.nom" class="flex items-center gap-3">
                <MmiLetter :nom="ue.nom" :tone="ue.tone" />
                <span class="flex flex-col">
                    <span class="font-semibold text-prune">{{ ue.nom }}</span>
                    <span class="body text-gris-600">{{ ue.description }}</span>
                </span>
            </li>
        </ul>
    </section>

    <aside class="flex gap-3 rounded-l bg-yellow-weak p-4">
        <span class="flex size-[38px] shrink-0 items-center justify-center rounded-m bg-white text-yellow-strong">
            <MmiIcon src="/icons/menu/question.svg" />
        </span>
        <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase text-yellow-strong">Bon à savoir</p>
            <p class="font-semibold text-prune">Une compétence se valide sur l’année</p>
            <p class="body text-prune">Ta moyenne se calcule sur le S1 et le S2 ensemble : une UE un peu faible au S1 peut se rattraper au S2. Le secrétariat MMI t’explique les règles précises.</p>
        </div>
    </aside>
</template>
