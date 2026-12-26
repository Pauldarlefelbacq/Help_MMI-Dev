<script setup lang="ts">
interface Props {
    nom: string
    tone: 'violet' | 'yellow' | 'corail' | 'mint'
    /** Sur un fond déjà coloré, la pastille est blanche. */
    blanc?: boolean
}
defineProps<Props>()

const textes = { violet: 'text-violet', yellow: 'text-yellow-strong', corail: 'text-corail-strong', mint: 'text-mint-strong' }
const fonds = { violet: 'bg-violet-50', yellow: 'bg-yellow-weak', corail: 'bg-corail-weak', mint: 'bg-mint-weak' }
</script>

<template>
    <span class="flex size-10 shrink-0 items-center justify-center rounded-m font-bold" :class="[textes[tone], blanc ? 'bg-white' : fonds[tone]]" aria-hidden="true">{{ nom.charAt(0) }}</span>
</template>
