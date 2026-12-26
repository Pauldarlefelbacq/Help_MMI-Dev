<script setup lang="ts">
interface Props {
    label: string
    min: number
    max: number
    step?: number
    /** Suffixe affiché après la valeur (ex. « % ») */
    unit?: string
    /** Repères aux deux bouts du curseur (« A » petit et grand par défaut : taille du texte) */
    minLabel?: string
    maxLabel?: string
}
const props = withDefaults(defineProps<Props>(), { step: 1, unit: '', minLabel: 'A', maxLabel: 'A' })

const model = defineModel<number>({ required: true })
const id = useId()
const progress = computed(() => ((model.value - props.min) / (props.max - props.min)) * 100)
</script>

<template>
    <div class="flex w-full flex-col gap-3 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <div class="flex items-start justify-between">
            <label :for="id" class="text-base font-semibold leading-[1.375rem] text-prune">{{ label }}</label>
            <output :for="id" class="body font-semibold text-violet">{{ model }} {{ unit }}</output>
        </div>
        <div class="flex items-center gap-3">
            <span class="body text-gris-600" aria-hidden="true">{{ minLabel }}</span>
            <input
                :id="id"
                v-model.number="model"
                type="range"
                :min="min"
                :max="max"
                :step="step"
                :aria-valuetext="`${model} ${unit}`"
                class="h-2 flex-1 cursor-pointer appearance-none rounded-full accent-violet"
                :style="{ background: `linear-gradient(to right, var(--color-violet) ${progress}%, var(--color-violet-100) ${progress}%)` }"
            >
            <span class="font-bold text-prune" :class="maxLabel === 'A' ? 'text-xl' : 'body'" aria-hidden="true">{{ maxLabel }}</span>
        </div>
    </div>
</template>

<style scoped>
/* Poignée ronde de la maquette (24 px, violette, bord blanc) */
input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    width: 24px;
    height: 24px;
    border-radius: 999px;
    background: var(--color-violet);
    border: 4px solid var(--color-white);
    box-shadow: 0 0 0 1px var(--color-violet);
}
input[type="range"]::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 999px;
    background: var(--color-violet);
    border: 4px solid var(--color-white);
    box-shadow: 0 0 0 1px var(--color-violet);
}
</style>
