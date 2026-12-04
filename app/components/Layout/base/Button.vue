<script setup lang="ts">
interface Props {
    variant?: 'primary' | 'secondary'
    type?: 'button' | 'submit'
    /** Affiche la flèche à droite du libellé */
    arrow?: boolean
    loading?: boolean
    disabled?: boolean
}
const props = withDefaults(defineProps<Props>(), {
    variant: 'primary',
    type: 'button',
    arrow: false,
    loading: false,
    disabled: false,
})
</script>

<template>
    <button
        :type="props.type"
        :disabled="props.disabled || props.loading"
        :aria-busy="props.loading"
        class="flex h-[52px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-m px-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet disabled:cursor-not-allowed disabled:opacity-60"
        :class="props.variant === 'primary'
            ? 'bg-violet text-white hover:bg-violet-700'
            : 'border-[1.5px] border-violet-100 bg-white text-violet hover:bg-violet-50'"
    >
        <span
            v-if="props.loading"
            class="size-5 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
        />
        <slot />
        <img
            v-if="props.arrow && !props.loading && props.variant === 'primary'"
            src="/icons/fleche-blanche.svg"
            alt=""
            class="size-5 rotate-180"
        >
    </button>
</template>
