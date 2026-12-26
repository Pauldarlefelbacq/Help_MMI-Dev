<script setup lang="ts">
import type { Iut } from '~/types/types'

/** Choix du site, pour les visiteurs et les comptes sans IUT. */
interface Props {
    iuts: Iut[]
}
defineProps<Props>()

const model = defineModel<number | null>({ required: true })
const id = useId()
</script>

<template>
    <div class="flex flex-col gap-1">
        <label :for="id" class="text-xs font-medium text-gris-600">Site</label>
        <select :id="id" v-model="model" class="w-full rounded-m border border-gris-300 bg-white px-4 py-3 text-[0.938rem] text-prune">
            <option v-for="iut in iuts" :key="iut.id" :value="iut.id">{{ iut.nom }}</option>
        </select>
    </div>
</template>
