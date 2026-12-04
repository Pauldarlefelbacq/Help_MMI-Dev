<script setup lang="ts" generic="T extends string | number | null">
interface Props {
    name: string
    value: T
    label: string
    description?: string
    /** tile = carte centrée (ex. année) · row = ligne avec bouton radio visible (ex. site) */
    variant?: 'tile' | 'row'
}
const props = withDefaults(defineProps<Props>(), { variant: 'row' })

const model = defineModel<T>()
const checked = computed(() => model.value === props.value)
</script>

<template>
    <label
        class="flex flex-1 cursor-pointer rounded-m border transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet"
        :class="[
            variant === 'tile'
                ? 'flex-col items-center gap-[2px] px-[10px] py-3 text-center'
                : 'w-full items-center gap-[14px] px-4 py-[14px]',
            checked && variant === 'tile' && 'border-violet bg-violet',
            checked && variant === 'row' && 'border-violet bg-violet-50 outline outline-violet',
            !checked && 'border-gris-300 bg-white hover:border-violet-400',
        ]"
    >
        <input
            v-model="model"
            type="radio"
            :name="name"
            :value="value"
            :class="variant === 'tile' ? 'sr-only' : 'size-[22px] shrink-0 accent-violet'"
        >
        <span class="flex flex-col gap-[2px]">
            <span
                class="text-base font-semibold leading-[1.375rem]"
                :class="checked && variant === 'tile' ? 'text-white' : 'text-prune'"
            >{{ label }}</span>
            <span
                v-if="description"
                class="body"
                :class="checked && variant === 'tile' ? 'text-violet-100' : 'text-gris-600'"
            >{{ description }}</span>
        </span>
    </label>
</template>
