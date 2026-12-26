<script setup lang="ts">
interface Props {
    label: string
    value: number
    max: number
}
defineProps<Props>()
</script>

<template>
    <div class="flex w-full flex-col gap-1">
        <p class="body flex justify-between text-gris-600">
            <span>{{ label }}</span>
            <span>{{ value }} / {{ max }}</span>
        </p>
        <div role="progressbar" :aria-label="label" :aria-valuenow="value" aria-valuemin="0" :aria-valuemax="max" class="h-2 w-full overflow-hidden rounded-full bg-violet-100">
            <div class="h-full rounded-full bg-violet" :style="{ width: `${max ? (value / max) * 100 : 0}%` }" />
        </div>
    </div>
</template>
