<script setup lang="ts">
interface Props {
    items: string[]
}
defineProps<Props>()
</script>

<template>
    <ul class="flex w-full flex-col gap-2 rounded-l bg-mint-weak p-4">
        <li v-for="item in items" :key="item" class="body flex gap-[10px] text-prune">
            <img src="/icons/valider-menthe.svg" alt="" class="size-4 shrink-0">
            {{ item }}
        </li>
    </ul>
</template>
