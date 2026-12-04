<script setup lang="ts">
interface Props {
    label: string
    description?: string
    /** Option obligatoire : affiche un badge « Requis » au lieu de l'interrupteur */
    locked?: boolean
}
defineProps<Props>()

const model = defineModel<boolean>({ default: false })
const id = useId()
</script>

<template>
    <div class="flex w-full items-center gap-3 py-[14px]">
        <div class="flex flex-1 flex-col gap-[2px]">
            <span :id="`${id}-label`" class="text-base font-semibold leading-[1.375rem] text-prune">{{ label }}</span>
            <span v-if="description" :id="`${id}-desc`" class="body text-gris-600">{{ description }}</span>
        </div>

        <span
            v-if="locked"
            class="shrink-0 rounded-full bg-mint-weak px-[10px] py-1 text-xs font-semibold text-mint-strong"
        >Requis</span>
        <button
            v-else
            type="button"
            role="switch"
            :aria-checked="model"
            :aria-labelledby="`${id}-label`"
            :aria-describedby="description ? `${id}-desc` : undefined"
            class="relative h-[28px] w-[46px] shrink-0 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            :class="model ? 'bg-violet' : 'bg-gris-300'"
            @click="model = !model"
        >
            <span
                class="absolute left-[3px] top-[3px] size-[22px] rounded-full bg-white shadow transition-transform"
                :class="{ 'translate-x-[18px]': model }"
            />
        </button>
    </div>
</template>
