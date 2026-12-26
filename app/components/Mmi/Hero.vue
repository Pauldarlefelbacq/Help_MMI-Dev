<script setup lang="ts">
interface Props {
    surtitre: string
    titre: string
    sousTitre?: string
}
defineProps<Props>()
</script>

<template>
    <header class="-mx-5 -mt-4 flex items-center gap-3 rounded-b-xl bg-violet px-6 pb-6 pt-8 text-white">
        <div class="flex min-w-0 flex-1 flex-col gap-1">
            <p class="text-xs font-semibold uppercase">{{ surtitre }}</p>
            <h1>{{ titre }}</h1>
            <p v-if="sousTitre" class="body text-violet-100">{{ sousTitre }}</p>
        </div>
        <span class="flex size-[52px] shrink-0 items-center justify-center rounded-l bg-white/20">
            <MmiIcon src="/icons/nav/mmi.svg" class="!size-7" />
        </span>
    </header>
</template>
