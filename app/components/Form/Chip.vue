<script setup lang="ts">
interface Props {
    value: string
    label: string
    name?: string
}
const props = defineProps<Props>()

const model = defineModel<string[]>({ default: () => [] })
const checked = computed(() => model.value.includes(props.value))
</script>

<template>
    <label
        class="body inline-flex cursor-pointer items-center gap-[6px] rounded-full border px-[14px] py-[9px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet has-[:focus-visible]:ring-offset-2"
        :class="checked ? 'border-violet bg-violet text-white' : 'border-gris-300 bg-white text-prune hover:border-violet-400'"
    >
        <input v-model="model" type="checkbox" :name="name" :value="value" class="sr-only">
        <img v-if="checked" src="/icons/valider-blanc.svg" alt="" class="size-[14px]">
        {{ label }}
    </label>
</template>
