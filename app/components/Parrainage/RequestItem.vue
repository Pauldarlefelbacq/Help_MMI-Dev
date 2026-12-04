<script setup lang="ts">
import type { Sponsorship } from '~/types/types'

interface Props {
    parrainage: Sponsorship
    /** Id de l'utilisateur connecté, pour savoir s'il est parrain ou filleul */
    userId: number
    accepting?: boolean
}
const props = defineProps<Props>()
defineEmits<{ accept: [id: number] }>()

const estParrain = computed(() => props.parrainage.idUserParrain === props.userId)
const autre = computed(() => estParrain.value ? props.parrainage.idUserFils : props.parrainage.idUserParrain)
const date = computed(() =>
    new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(new Date(props.parrainage.dateCreation)),
)
</script>

<template>
    <li class="flex items-center gap-3 border-b border-violet-50 py-3 last:border-b-0">
        <span
            class="flex size-[38px] shrink-0 items-center justify-center rounded-m"
            :class="estParrain ? 'bg-yellow-weak' : 'bg-violet-50'"
        >
            <img :src="estParrain ? '/icons/menu/etoile.svg' : '/icons/menu/mail.svg'" alt="" class="size-[18px]">
        </span>
        <div class="flex min-w-0 flex-1 flex-col gap-[2px]">
            <span class="body font-semibold text-prune">
                {{ estParrain ? 'Demande reçue' : 'Ma demande' }}
                <template v-if="autre"> · {{ estParrain ? 'filleul·e' : 'parrain' }} n° {{ autre }}</template>
            </span>
            <span class="body text-gris-600">Envoyée le {{ date }}</span>
        </div>

        <span
            v-if="parrainage.isAccepted"
            class="shrink-0 rounded-full bg-mint-weak px-[10px] py-1 text-xs font-semibold text-mint-strong"
        >Acceptée</span>
        <button
            v-else-if="estParrain"
            type="button"
            class="shrink-0 cursor-pointer rounded-full bg-violet px-[14px] py-[7px] text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
            :disabled="accepting"
            @click="$emit('accept', parrainage.id)"
        >
            {{ accepting ? '…' : 'Accepter' }}
        </button>
        <span v-else class="shrink-0 rounded-full bg-yellow-weak px-[10px] py-1 text-xs font-semibold text-yellow-strong">En attente</span>
    </li>
</template>
