<script setup lang="ts">
interface Props {
    tone?: 'violet' | 'mint' | 'yellow' | 'corail' | 'gris'
}
withDefaults(defineProps<Props>(), { tone: 'gris' })

const tones = {
    violet: 'bg-violet-100 text-violet-700',
    mint: 'bg-mint-weak text-mint-strong',
    yellow: 'bg-yellow-weak text-yellow-strong',
    corail: 'bg-corail-weak text-corail-strong',
    gris: 'bg-background text-gris-600',
}
</script>

<template>
    <span class="inline-flex shrink-0 items-center rounded-full px-[10px] py-1 text-[0.6875rem] font-semibold leading-[14px]" :class="tones[tone]">
        <slot />
    </span>
</template>
