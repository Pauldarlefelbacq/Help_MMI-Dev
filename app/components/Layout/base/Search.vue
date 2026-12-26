<script setup lang="ts">
interface Props {
    label: string
    placeholder?: string
}
defineProps<Props>()

const model = defineModel<string>({ default: '' })
const id = useId()
</script>

<template>
    <div class="flex w-full items-center gap-3 rounded-l bg-white px-4 py-3 shadow-[0_4px_16px_rgba(48,36,65,0.06)] focus-within:outline-2 focus-within:outline-violet">
        <span class="size-5 shrink-0 bg-violet" :style="{ maskImage: 'url(/icons/menu/recherche.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
        <label :for="id" class="sr-only">{{ label }}</label>
        <input
            :id="id"
            v-model="model"
            type="search"
            :placeholder="placeholder"
            class="w-full bg-transparent text-[0.938rem] text-prune outline-none placeholder:text-gris-600"
        >
    </div>
</template>
