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
        class="flex w-full cursor-pointer items-center gap-[14px] rounded-m border px-4 py-[14px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet"
        :class="checked ? 'border-violet bg-violet-50 outline outline-violet' : 'border-gris-300 bg-white hover:border-violet-400'"
    >
        <input v-model="model" type="checkbox" :name="name" :value="value" class="size-[22px] shrink-0 accent-violet">
        <span class="text-base font-semibold leading-[1.375rem] text-prune">{{ label }}</span>
    </label>
</template>
