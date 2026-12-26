<script setup lang="ts">
interface Props {
    label: string
}
defineProps<Props>()

const model = defineModel<boolean>({ default: false })
</script>

<template>
    <FormCheckbox v-model="model" :name="label">
        <span class="text-prune" :class="{ 'line-through opacity-60': model }">{{ label }}</span>
    </FormCheckbox>
</template>
