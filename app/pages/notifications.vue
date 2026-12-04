<script setup lang="ts">
useSeoMeta({ title: 'Notifications · HelpMMI' })

const preferences = usePreferences()
</script>

<template>
    <LayoutHeader title="Notifications" back-to="/profil" />

    <div class="flex w-full flex-col rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <FormSwitch
            v-model="preferences.notifications"
            label="Recevoir les notifications"
            description="Dates limites, nouvelles aides, événements du campus."
        />
    </div>

    <LayoutBaseEmptyState
        icon="/icons/menu/cloche.svg"
        title="Aucune notification pour l’instant"
        :text="preferences.notifications ? 'Tu seras prévenu·e ici des nouveautés.' : 'Les notifications sont désactivées.'"
    />
</template>
