<script setup lang="ts">
interface Props {
    variant?: 'error' | 'success'
}
withDefaults(defineProps<Props>(), { variant: 'error' })
</script>

<template>
    <div
        :role="variant === 'error' ? 'alert' : 'status'"
        class="body w-full rounded-m p-[14px] text-prune"
        :class="variant === 'error' ? 'bg-corail-weak' : 'bg-mint-weak'"
    >
        <slot />
    </div>
</template>
