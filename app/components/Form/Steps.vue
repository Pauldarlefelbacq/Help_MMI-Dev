<script setup lang="ts">
interface Props {
    current: number
    total: number
    /** Nom de l'étape en cours */
    label?: string
}
defineProps<Props>()
</script>

<template>
    <div class="flex w-full flex-col gap-2">
        <div class="flex justify-between text-xs font-medium">
            <span class="text-violet">Étape {{ current }} sur {{ total }}</span>
            <span v-if="label" class="text-gris-600">{{ label }}</span>
        </div>
        <div
            class="flex gap-[6px]"
            role="progressbar"
            :aria-valuenow="current"
            aria-valuemin="1"
            :aria-valuemax="total"
            :aria-valuetext="`Étape ${current} sur ${total}`"
        >
            <span
                v-for="step in total"
                :key="step"
                class="h-[6px] flex-1 rounded-full"
                :class="step <= current ? 'bg-violet' : 'bg-violet-100'"
            />
        </div>
    </div>
</template>
