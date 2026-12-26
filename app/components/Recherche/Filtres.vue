<script setup lang="ts">
/** Puces de filtre avec compteur ; la valeur 0 correspond à « Tout ». */
interface Props {
    items: { id: number, label: string, nombre: number }[]
    total: number
}
const props = defineProps<Props>()
const model = defineModel<number>({ default: 0 })

const puces = computed(() => [{ id: 0, label: 'Tout', nombre: props.total }, ...props.items])
</script>

<template>
    <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrer les aides">
        <button
            v-for="puce in puces"
            :key="puce.id"
            type="button"
            :aria-pressed="model === puce.id"
            class="body cursor-pointer rounded-full border px-[14px] py-[9px] font-semibold focus-visible:outline-2 focus-visible:outline-violet"
            :class="model === puce.id ? 'border-violet bg-violet text-white' : 'border-gris-300 bg-white text-prune'"
            @click="model = puce.id"
        >
            {{ puce.label }} · {{ puce.nombre }}
        </button>
    </div>
</template>
