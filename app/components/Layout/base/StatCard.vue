<script setup lang="ts">
interface Props {
    items: { value: string | number, label: string, to?: string }[]
}
defineProps<Props>()

const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
    <div class="flex w-full rounded-l bg-white py-[14px] shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <component
            :is="item.to ? NuxtLink : 'div'"
            v-for="item in items"
            :key="item.label"
            :to="item.to"
            class="flex flex-1 flex-col items-center gap-[2px] rounded-m no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
        >
            <span class="text-xl font-bold leading-[26px] text-violet">{{ item.value }}</span>
            <span class="body text-gris-600">{{ item.label }}</span>
        </component>
    </div>
</template>
