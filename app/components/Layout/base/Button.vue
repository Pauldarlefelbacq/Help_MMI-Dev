<script setup lang="ts">
interface Props {
    variant?: 'primary' | 'secondary'
    type?: 'button' | 'submit'
    /** Si défini, le bouton devient un lien de navigation */
    to?: string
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

const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
    <component
        :is="props.to ? NuxtLink : 'button'"
        :to="props.to"
        :type="props.to ? undefined : props.type"
        :disabled="props.to ? undefined : props.disabled || props.loading"
        :aria-busy="props.loading || undefined"
        class="flex h-[52px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-m px-5 text-[0.938rem] font-semibold leading-5 no-underline transition-colors hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet disabled:cursor-not-allowed disabled:opacity-60"
        :class="props.variant === 'primary'
            ? 'bg-violet text-white hover:bg-violet-700 hover:text-white'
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
    </component>
</template>
