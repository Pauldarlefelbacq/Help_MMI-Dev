<script setup lang="ts">
/** Aides déjà repérées d'après les réponses données. */
const props = defineProps<{ noms: string[] }>()

const apercu = computed(() => props.noms.slice(0, 3).join(', ') + (props.noms.length > 3 ? '…' : ''))
</script>

<template>
    <div class="w-full rounded-l bg-mint-weak p-4" role="status">
        <p class="font-semibold text-prune">Déjà {{ noms.length }} aide{{ noms.length > 1 ? 's' : '' }} à regarder</p>
        <p class="body text-mint-strong">{{ apercu }}</p>
    </div>
</template>
