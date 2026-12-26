<script setup lang="ts">
interface Props {
    titre: string
    aide: string
}
defineProps<Props>()
</script>

<template>
    <fieldset class="flex w-full flex-col gap-2">
        <legend class="mb-2 flex flex-col gap-1">
            <span class="text-2xl font-bold text-prune">{{ titre }}</span>
            <span class="body text-gris-600">{{ aide }}</span>
        </legend>
        <slot />
    </fieldset>
</template>
