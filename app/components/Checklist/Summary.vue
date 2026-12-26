<script setup lang="ts">
interface Props {
    faites: number
    total: number
}
const props = defineProps<Props>()

const pourcent = computed(() => props.total ? Math.round((props.faites / props.total) * 100) : 0)
const reste = computed(() => props.total - props.faites)
</script>

<template>
    <div class="flex w-full items-center gap-4 rounded-l bg-prune p-4 text-white">
        <div class="relative size-[72px] shrink-0">
            <!-- pathLength=100 : le trait se mesure directement en pourcentage -->
            <svg viewBox="0 0 36 36" class="size-full -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15" fill="none" stroke-width="4" class="stroke-white/20" />
                <circle v-if="pourcent" cx="18" cy="18" r="15" fill="none" stroke-width="4" stroke-linecap="round" pathLength="100" :stroke-dasharray="`${pourcent} 100`" class="stroke-mint-weak" />
            </svg>
            <span class="body absolute inset-0 flex items-center justify-center font-semibold" aria-hidden="true">{{ pourcent }} %</span>
        </div>
        <div class="flex flex-col gap-1" role="status">
            <p class="text-xl font-bold">{{ faites }} étape{{ faites > 1 ? 's' : '' }} sur {{ total }}</p>
            <p class="body">{{ reste ? `Encore ${reste} et c’est bouclé.` : 'Tout est fait, bravo !' }}</p>
        </div>
    </div>
</template>
