<script setup lang="ts">
definePageMeta({
    validate: route => ['1', '2'].includes(String(route.params.numero)),
})

const route = useRoute()
const numero = computed(() => Number(route.params.numero))
const fonds = { violet: 'bg-violet-50', yellow: 'bg-yellow-weak', corail: 'bg-corail-weak', mint: 'bg-mint-weak' }
const chiffres = [
    { valeur: 30, label: 'ECTS' },
    { valeur: UE.length, label: 'UE' },
    { valeur: UE.reduce((total, ue) => total + ue.ressources.length, 0), label: 'ressources' },
]

useSeoMeta({ title: () => `Semestre ${numero.value} · HelpMMI` })
</script>

<template>
    <LayoutHeader :title="`Semestre ${numero}`" back-to="/mmi" />

    <dl class="grid grid-cols-3 rounded-l bg-white p-4 text-center shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <div v-for="chiffre in chiffres" :key="chiffre.label" class="flex flex-col-reverse">
            <dt class="body text-gris-600">{{ chiffre.label }}</dt>
            <dd class="text-xl font-bold text-violet">{{ chiffre.valeur }}</dd>
        </div>
    </dl>

    <section
        v-for="ue in UE"
        :key="ue.nom"
        class="overflow-hidden rounded-l bg-white shadow-[0_4px_16px_rgba(48,36,65,0.06)]"
    >
        <div class="flex items-center gap-3 px-4 py-3" :class="fonds[ue.tone]">
            <MmiLetter :nom="ue.nom" :tone="ue.tone" blanc />
            <h2 class="text-prune">UE · {{ ue.nom }}</h2>
        </div>
        <ul class="flex flex-col gap-3 p-4">
            <li v-for="[code, titre, type] in ue.ressources" :key="code" class="flex items-start gap-3">
                <AdminBadge tone="gris">R{{ numero }}.{{ code }}</AdminBadge>
                <span class="flex flex-col">
                    <span class="body font-semibold text-prune">{{ titre }}</span>
                    <span class="body text-gris-600">{{ type }}</span>
                </span>
            </li>
        </ul>
    </section>
</template>
