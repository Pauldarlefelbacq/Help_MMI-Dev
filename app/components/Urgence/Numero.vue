<script setup lang="ts">
/** Numéro à appeler en un geste : toute la carte lance l'appel. */
interface Props {
    numero: string
    description: string
}
const props = defineProps<Props>()
const lien = computed(() => `tel:${props.numero.replace(/\s/g, '')}`)
</script>

<template>
    <a :href="lien" class="flex items-center gap-3 rounded-l bg-white p-3 no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prune">
        <span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-corail-strong">
            <span class="size-5 bg-white" :style="{ maskImage: 'url(/icons/menu/telephone.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
        </span>
        <span class="flex min-w-0 flex-col">
            <span class="text-xl font-bold leading-[26px] text-corail-strong">{{ numero }}</span>
            <span class="body font-normal text-gris-600">{{ description }}</span>
        </span>
    </a>
</template>
