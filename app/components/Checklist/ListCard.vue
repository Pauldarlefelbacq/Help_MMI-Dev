<script setup lang="ts">
interface Props {
    to: string
    titre: string
    faites: number
    total: number
    /** La check-list en cours est mise en avant. */
    actif?: boolean
}
const props = defineProps<Props>()

const pourcent = computed(() => props.total ? (props.faites / props.total) * 100 : 0)
</script>

<template>
    <NuxtLink
        :to="to"
        class="flex w-full flex-col gap-2 rounded-l p-4 no-underline shadow-[0_4px_16px_rgba(48,36,65,0.06)] hover:no-underline"
        :class="actif ? 'bg-prune text-white hover:text-white' : 'bg-white text-prune hover:text-prune'"
    >
        <span class="flex items-start gap-3">
            <span class="flex min-w-0 flex-1 flex-col">
                <span class="font-semibold">{{ titre }}</span>
                <span v-if="actif" class="body font-normal text-violet-100">Ta check-list en cours</span>
            </span>
            <span class="body font-semibold">{{ faites }}/{{ total }}</span>
        </span>
        <span class="h-1.5 overflow-hidden rounded-full" :class="actif ? 'bg-white/20' : 'bg-violet-100'" aria-hidden="true">
            <span class="block h-full rounded-full" :class="actif ? 'bg-mint-weak' : 'bg-violet'" :style="{ width: `${pourcent}%` }" />
        </span>
    </NuxtLink>
</template>
