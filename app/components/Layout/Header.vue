<script setup lang="ts">
interface Props {
    title: string
}
defineProps<Props>()
</script>

<template>
    <header>
        <h3>{{ title }}</h3>
    </header>
</template>