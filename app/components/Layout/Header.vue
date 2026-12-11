<script setup lang="ts">
interface Props {
    title: string
    /** Lien du bouton retour. Sans lien, `showBack` émet l'événement `back`. */
    backTo?: string
    showBack?: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{ back: [] }>()
</script>

<template>
    <header class="flex h-16 w-full items-center">
        <LayoutBaseButtonIcon
            v-if="props.backTo || props.showBack"
            icon="/icons/retour.svg"
            label="Retour"
            :to="props.backTo"
            @click="!props.backTo && emit('back')"
        />
        <h3 class="flex-1 text-center text-prune">{{ title }}</h3>
        <!-- Espace symétrique pour garder le titre centré -->
        <span v-if="props.backTo || props.showBack" class="size-[42px] shrink-0" aria-hidden="true" />
    </header>
</template>
