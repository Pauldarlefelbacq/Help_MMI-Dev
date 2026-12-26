<script setup lang="ts">
definePageMeta({
    validate: route => ['1', '2'].includes(String(route.params.numero)),
})

const route = useRoute()
const numero = computed(() => Number(route.params.numero))
const fonds = { violet: 'bg-violet-50', yellow: 'bg-yellow-weak', corail: 'bg-corail-weak', mint: 'bg-mint-weak' }

useSeoMeta({ title: () => `Semestre ${numero.value} · HelpMMI` })
</script>

<template>
    <LayoutHeader :title="`Semestre ${numero}`" back-to="/mmi" />

    <section
        v-for="ue in UE"
        :key="ue.nom"
        class="overflow-hidden rounded-l bg-white shadow-[0_4px_16px_rgba(48,36,65,0.06)]"
    >
        <h2 class="px-4 py-3 text-prune" :class="fonds[ue.tone]">UE · {{ ue.nom }}</h2>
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
