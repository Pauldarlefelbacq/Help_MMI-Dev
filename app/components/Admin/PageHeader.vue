<script setup lang="ts">
interface Props {
    title: string
    subtitle?: string
}
defineProps<Props>()
</script>

<template>
    <header class="flex flex-wrap items-end justify-between gap-4">
        <div class="flex flex-col gap-1">
            <h1 class="text-prune">{{ title }}</h1>
            <p v-if="subtitle" class="body text-gris-600">{{ subtitle }}</p>
        </div>
        <slot />
    </header>
</template>
