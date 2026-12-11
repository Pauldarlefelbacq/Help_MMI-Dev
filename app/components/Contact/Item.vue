<script setup lang="ts">
import type { Contact } from '~/types/types'

/** Ligne d'annuaire : ouvre la fiche, bouton d'appel direct si un numéro existe. */
interface Props {
    contact: Contact
}
const props = defineProps<Props>()
const telephone = computed(() => formatTelephone(props.contact.telephone))
</script>

<template>
    <li class="flex items-center gap-3 border-b border-violet-50 py-3 last:border-b-0">
        <NuxtLink
            :to="`/contacts/${contact.id}`"
            class="flex min-w-0 flex-1 items-center gap-3 rounded-m no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
        >
            <span class="flex size-[42px] shrink-0 items-center justify-center rounded-m bg-violet-50">
                <span class="size-5 bg-violet" :style="{ maskImage: 'url(/icons/menu/telephone.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
            </span>
            <span class="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span class="text-base font-semibold leading-[1.375rem] text-prune">{{ contact.service }}</span>
                <span class="body truncate text-gris-600">{{ contact.description }}</span>
                <span v-if="contact.horaires" class="body truncate text-mint-strong">{{ contact.horaires }}</span>
            </span>
        </NuxtLink>
        <a
            v-if="telephone"
            :href="telephone.lien"
            class="flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-50 hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-violet"
            :aria-label="`Appeler ${contact.service} au ${telephone.affiche}`"
        >
            <span class="size-[18px] bg-violet" :style="{ maskImage: 'url(/icons/menu/telephone.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
        </a>
    </li>
</template>
