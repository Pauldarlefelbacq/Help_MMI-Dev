<script setup lang="ts">
/** Tuile « En bref » d'une fiche aide. */
interface Props {
    label: string
    value: string
    tone?: 'violet' | 'mint' | 'yellow'
}
withDefaults(defineProps<Props>(), { tone: 'violet' })

const tones = {
    violet: 'bg-violet-50',
    mint: 'bg-mint-weak',
    yellow: 'bg-yellow-weak',
}
</script>

<template>
    <div class="flex min-w-0 flex-col gap-1 rounded-m p-3" :class="tones[tone]">
        <dt class="text-xs font-medium text-gris-600">{{ label }}</dt>
        <dd class="body break-words font-semibold text-prune">{{ value }}</dd>
    </div>
</template>
