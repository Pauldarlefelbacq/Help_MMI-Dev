<script setup lang="ts">
useSeoMeta({ title: 'Logiciels · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Ressources" back-to="/mmi" />
    <h2 class="text-prune">Les logiciels de tes cours</h2>
    <ul class="flex flex-col gap-4 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <li v-for="logiciel in LOGICIELS" :key="logiciel.nom" class="flex items-center gap-3">
            <span class="flex size-10 shrink-0 items-center justify-center rounded-m bg-violet-50 text-violet">
                <MmiIcon src="/icons/menu/telecharger.svg" />
            </span>
            <span class="flex min-w-0 flex-1 flex-col">
                <span class="font-semibold text-prune">{{ logiciel.nom }}</span>
                <span class="body text-gris-600">{{ logiciel.description }}</span>
            </span>
            <AdminBadge :tone="logiciel.acces === 'Gratuit' ? 'mint' : 'violet'">{{ logiciel.acces }}</AdminBadge>
        </li>
    </ul>
</template>
