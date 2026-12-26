<script setup lang="ts">
defineProps<{ id: string, titre: string, texte?: string }>()
</script>

<template>
    <div>
        <h2 :id="id" class="text-prune">{{ titre }}</h2>
        <p v-if="texte" class="body text-gris-600">{{ texte }}</p>
    </div>
</template>
