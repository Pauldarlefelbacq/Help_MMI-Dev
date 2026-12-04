<script setup lang="ts">
interface Props {
    title?: string
    /** Petit compteur gris à droite du titre (ex. « 11 contacts ») */
    count?: string
}
defineProps<Props>()
</script>

<template>
    <section class="flex min-w-0 flex-col gap-4 rounded-l bg-white p-5 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <div v-if="title || count || $slots.actions" class="flex items-center justify-between gap-3">
            <h2 v-if="title" class="text-base font-semibold leading-[1.375rem] text-prune">{{ title }}</h2>
            <div class="flex items-center gap-2">
                <slot name="actions" />
                <span v-if="count" class="rounded-full bg-background px-[10px] py-1 text-[0.6875rem] font-semibold text-gris-600">{{ count }}</span>
            </div>
        </div>
        <slot />
    </section>
</template>
