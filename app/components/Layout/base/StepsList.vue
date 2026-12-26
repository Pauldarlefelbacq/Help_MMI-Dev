<script setup lang="ts">
interface Props {
    items: { title?: string, text: string }[]
    /** list = une seule carte (« Comment ça marche ») · cards = une carte par élément (charte) */
    variant?: 'list' | 'cards'
}
withDefaults(defineProps<Props>(), { variant: 'list' })
</script>

<template>
    <ol
        class="flex w-full flex-col"
        :class="variant === 'list' ? 'rounded-l bg-white px-4 py-[6px] shadow-[0_4px_16px_rgba(48,36,65,0.06)]' : 'gap-3'"
    >
        <li
            v-for="(item, index) in items"
            :key="index"
            class="flex gap-3"
            :class="variant === 'list' ? 'py-3' : 'rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]'"
        >
            <span class="body flex size-[30px] shrink-0 items-center justify-center rounded-full bg-violet-50 font-semibold text-violet" aria-hidden="true">
                {{ index + 1 }}
            </span>
            <div class="flex flex-col gap-[2px]">
                <h3 v-if="item.title" class="text-prune">{{ item.title }}</h3>
                <p class="body text-gris-600" :class="{ 'self-center pt-[6px]': !item.title }">{{ item.text }}</p>
            </div>
        </li>
    </ol>
</template>
