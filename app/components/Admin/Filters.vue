<script setup lang="ts" generic="T extends string | number | null">
/** Filtres en puces (un seul choix), comme dans la maquette : « ✓ Tous · 11 », « IUT »… */
interface Props {
    options: { value: T, label: string, count?: number }[]
    label: string
}
defineProps<Props>()

const model = defineModel<T>()
</script>

<template>
    <div class="flex flex-wrap gap-2" role="radiogroup" :aria-label="label">
        <button
            v-for="option in options"
            :key="String(option.value)"
            type="button"
            role="radio"
            :aria-checked="model === option.value"
            class="body inline-flex cursor-pointer items-center gap-[6px] rounded-full border px-[14px] py-[9px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            :class="model === option.value ? 'border-violet bg-violet text-white' : 'border-gris-300 bg-white text-prune hover:border-violet-400'"
            @click="model = option.value"
        >
            <img v-if="model === option.value" src="/icons/valider-blanc.svg" alt="" class="size-[14px]">
            {{ option.label }}<template v-if="option.count !== undefined"> · {{ option.count }}</template>
        </button>
    </div>
</template>
