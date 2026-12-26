<script setup lang="ts">
/** Icône SVG teintée par la couleur du texte. */
defineProps<{ src: string }>()
</script>

<template>
    <span class="inline-block size-5 shrink-0 bg-current" :style="{ maskImage: `url(${src})`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }" aria-hidden="true" />
</template>
