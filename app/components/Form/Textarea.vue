<script setup lang="ts">
interface Props {
    label: string
    name: string
    placeholder?: string
    maxlength?: number
    rows?: number
    error?: string
}
withDefaults(defineProps<Props>(), { rows: 4 })

const model = defineModel<string>({ default: '' })
const id = useId()
</script>

<template>
    <div class="flex w-full flex-col gap-1">
        <div
            class="group flex w-full flex-col gap-[2px] rounded-m border bg-white px-4 py-3 focus-within:border-violet focus-within:outline focus-within:outline-violet"
            :class="error ? 'border-corail-strong outline outline-corail-strong' : 'border-gris-300'"
        >
            <label :for="id" class="text-xs font-medium group-focus-within:text-violet" :class="error ? 'text-corail-strong' : 'text-gris-600'">{{ label }}</label>
            <textarea
                :id="id"
                v-model="model"
                :name="name"
                :rows="rows"
                :placeholder="placeholder"
                :maxlength="maxlength"
                :aria-invalid="error ? true : undefined"
                :aria-describedby="error ? `${id}-error` : undefined"
                class="w-full resize-none bg-transparent text-[0.938rem] leading-[1.375rem] text-prune outline-none placeholder:text-gris-600/60"
            />
            <span v-if="maxlength" class="text-xs text-gris-600">{{ model.length }} / {{ maxlength }}</span>
        </div>
        <p v-if="error" :id="`${id}-error`" class="body text-corail-strong">{{ error }}</p>
    </div>
</template>
