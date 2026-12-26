<script setup lang="ts">
/** « Ce qui m’arrive » : tuile qui mène vers la bonne aide. */
interface Props {
    to: string
    title: string
    icon: string
    tone?: 'violet' | 'mint' | 'yellow' | 'corail'
}
withDefaults(defineProps<Props>(), { tone: 'violet' })

const tones = {
    violet: 'bg-violet-50',
    mint: 'bg-mint-weak',
    yellow: 'bg-yellow-weak',
    corail: 'bg-corail-weak',
}
</script>

<template>
    <NuxtLink :to="to" class="flex flex-col gap-3 rounded-l bg-white p-[14px] no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline focus-visible:outline-2 focus-visible:outline-violet">
        <span class="flex size-11 items-center justify-center rounded-m" :class="tones[tone]">
            <img :src="icon" alt="" class="size-6">
        </span>
        <span class="text-base font-semibold leading-[1.375rem] text-prune">{{ title }}</span>
    </NuxtLink>
</template>
