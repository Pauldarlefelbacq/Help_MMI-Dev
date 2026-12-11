<script setup lang="ts">
interface Props {
    name: string
    required?: boolean
    error?: string
}
defineProps<Props>()

const model = defineModel<boolean>({ default: false })
const id = useId()
</script>

<template>
    <div class="flex w-full flex-col gap-1">
        <div class="flex w-full items-start gap-3">
            <input
                :id="id"
                v-model="model"
                type="checkbox"
                :name="name"
                :required="required"
                :aria-invalid="error ? true : undefined"
                :aria-describedby="error ? `${id}-error` : undefined"
                class="mt-0.5 size-[22px] shrink-0 cursor-pointer accent-violet"
            >
            <label :for="id" class="body flex-1 cursor-pointer text-gris-600">
                <slot />
            </label>
        </div>
        <p v-if="error" :id="`${id}-error`" class="body text-corail-strong">{{ error }}</p>
    </div>
</template>
