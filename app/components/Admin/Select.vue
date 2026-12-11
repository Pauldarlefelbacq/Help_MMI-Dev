<script setup lang="ts" generic="T extends string | number | null">
interface Props {
    label: string
    options: { value: T, label: string }[]
    /** Option vide en tête de liste (ex. « Aucun ») */
    placeholder?: string
    required?: boolean
    error?: string
}
const props = defineProps<Props>()

const model = defineModel<T | null>()
const id = useId()
</script>

<template>
    <div class="flex w-full flex-col gap-[6px]">
        <label :for="id" class="text-xs font-medium text-gris-600">
            {{ label }}<span v-if="required" aria-hidden="true"> *</span>
        </label>
        <select
            :id="id"
            v-model="model"
            :required="required"
            :aria-invalid="error ? true : undefined"
            :aria-describedby="error ? `${id}-error` : undefined"
            class="w-full cursor-pointer rounded-m border bg-white px-4 py-3 text-[0.938rem] leading-5 text-prune outline-none focus:border-violet focus:outline focus:outline-violet"
            :class="error ? 'border-corail-strong' : 'border-gris-300'"
        >
            <option v-if="props.placeholder !== undefined" :value="null">{{ props.placeholder }}</option>
            <option v-for="option in options" :key="String(option.value)" :value="option.value">{{ option.label }}</option>
        </select>
        <p v-if="error" :id="`${id}-error`" class="body text-corail-strong">{{ error }}</p>
    </div>
</template>
