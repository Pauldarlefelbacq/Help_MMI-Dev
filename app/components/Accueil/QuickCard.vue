<script setup lang="ts">
/** Tuile « Accès rapide » : toute la tuile est un lien. */
interface Props {
    to: string
    title: string
    text: string
    icon: string
    tone?: 'violet' | 'yellow' | 'mint' | 'light'
}
withDefaults(defineProps<Props>(), { tone: 'light' })

const tones = {
    violet: 'bg-violet',
    yellow: 'bg-yellow-weak',
    mint: 'bg-mint-weak',
    light: 'bg-violet-50',
}
</script>

<template>
    <NuxtLink
        :to="to"
        class="flex flex-col gap-3 rounded-l p-[14px] no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
        :class="tones[tone]"
    >
        <span class="flex size-[38px] items-center justify-center rounded-m" :class="tone === 'violet' ? 'bg-white/20' : 'bg-white'">
            <span
                class="size-[18px]"
                :class="tone === 'violet' ? 'bg-white' : 'bg-prune'"
                :style="{ maskImage: `url(${icon})`, maskSize: 'contain', maskRepeat: 'no-repeat' }"
                aria-hidden="true"
            />
        </span>
        <span class="flex flex-col gap-1">
            <span class="text-base font-semibold leading-[1.375rem]" :class="tone === 'violet' ? 'text-white' : 'text-prune'">{{ title }}</span>
            <span class="body font-normal" :class="tone === 'violet' ? 'text-violet-100' : 'text-gris-600'">{{ text }}</span>
        </span>
    </NuxtLink>
</template>
