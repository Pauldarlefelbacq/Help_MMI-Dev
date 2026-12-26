<script setup lang="ts">
useSeoMeta({ title: 'Thèmes · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Thèmes" back-to="/explorer" />
    <div class="grid grid-cols-2 gap-[10px]">
        <ExplorerThemeCard v-for="theme in THEMES" :key="theme.slug" v-bind="theme" />
    </div>
</template>
