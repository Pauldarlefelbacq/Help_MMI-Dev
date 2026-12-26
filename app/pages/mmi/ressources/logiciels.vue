<script setup lang="ts">
useSeoMeta({ title: 'Logiciels · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Ressources" back-to="/mmi" />
    <h2 class="text-prune">Les logiciels de tes cours</h2>
    <MmiCard v-for="logiciel in LOGICIELS" :key="logiciel.nom" :title="logiciel.nom" :subtitle="logiciel.description">
        <AdminBadge :tone="logiciel.acces === 'Gratuit' ? 'mint' : 'violet'">{{ logiciel.acces }}</AdminBadge>
    </MmiCard>
</template>
