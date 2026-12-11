<script setup lang="ts">
interface Props {
    value: string
    label: string
    /** Chemin de l'icône affichée dans la pastille */
    icon: string
    name?: string
}
const props = defineProps<Props>()

const model = defineModel<string[]>({ default: () => [] })
const checked = computed(() => model.value.includes(props.value))
</script>

<template>
    <label
        class="flex flex-1 cursor-pointer flex-col gap-[10px] rounded-l border p-[14px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet has-[:focus-visible]:ring-offset-2"
        :class="checked ? 'border-violet bg-violet-50 outline outline-violet' : 'border-gris-300 bg-white hover:border-violet-400'"
    >
        <span class="flex items-start justify-between">
            <span class="flex size-10 items-center justify-center rounded-m" :class="checked ? 'bg-white' : 'bg-violet-50'">
                <img :src="icon" alt="" class="w-[22px]">
            </span>
            <input v-model="model" type="checkbox" :name="name" :value="value" class="sr-only">
            <span
                class="flex size-[22px] items-center justify-center rounded-s border-2"
                :class="checked ? 'border-violet bg-violet' : 'border-gris-300 bg-white'"
                aria-hidden="true"
            >
                <img v-if="checked" src="/icons/valider-blanc.svg" alt="" class="size-[14px]">
            </span>
        </span>
        <span class="body font-semibold text-prune">{{ label }}</span>
    </label>
</template>
