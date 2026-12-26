<script setup lang="ts">
const onglets = [
    { label: 'Aides', to: '/favoris' },
    { label: 'Contacts', to: '/favoris/contacts' },
    { label: 'Livret', to: '/favoris/livret' },
]
</script>

<template>
    <LayoutBaseTabs label="Types de favoris" :items="onglets" />
</template>
