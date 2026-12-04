<script setup lang="ts">
interface Props {
    items: { label: string, value: string }[]
}
defineProps<Props>()
</script>

<template>
    <dl class="flex w-full flex-col divide-y divide-gris-300 rounded-m border border-gris-300 bg-white">
        <div v-for="item in items" :key="item.label" class="flex flex-col gap-[2px] px-4 py-3">
            <dt class="text-xs font-medium text-gris-600">{{ item.label }}</dt>
            <dd class="break-words text-[0.938rem] leading-5 text-prune">{{ item.value }}</dd>
        </div>
    </dl>
</template>
