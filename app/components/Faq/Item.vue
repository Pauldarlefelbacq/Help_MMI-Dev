<script setup lang="ts">
import type { FaqComment } from '~/types/types'

/** Question dépliable : les réponses ne sont chargées qu'à la première ouverture. */
interface Props {
    question: FaqComment
}
const props = defineProps<Props>()

const { reponses } = useFaq()
const liste = ref<FaqComment[] | null>(null)
const erreur = ref(false)

async function onToggle(event: Event) {
    if (!(event.target as HTMLDetailsElement).open || liste.value || !props.question.repliesCount) return
    erreur.value = false
    try {
        liste.value = (await reponses(props.question.id)).items
    }
    catch {
        erreur.value = true
    }
}
</script>

<template>
    <details class="group rounded-l bg-white shadow-[0_4px_16px_rgba(48,36,65,0.06)]" @toggle="onToggle">
        <summary class="flex cursor-pointer list-none items-center gap-3 rounded-l p-4 focus-visible:outline-2 focus-visible:outline-violet [&::-webkit-details-marker]:hidden">
            <span class="body flex-1 break-words font-semibold text-prune">{{ question.text }}</span>
            <img src="/icons/menu/chevron.svg" alt="" class="size-4 shrink-0 rotate-90 transition-transform group-open:-rotate-90">
        </summary>
        <div class="flex flex-col gap-2 px-4 pb-4">
            <p v-if="!question.repliesCount" class="body text-gris-600">Pas encore de réponse.</p>
            <p v-else-if="erreur" class="body text-corail-strong" role="alert">Impossible de charger les réponses. Referme puis rouvre la question.</p>
            <p v-else-if="!liste" class="body text-gris-600">Chargement…</p>
            <template v-else>
                <p v-for="reponse in liste" :key="reponse.id" class="body whitespace-pre-line break-words rounded-m bg-background px-4 py-3 text-prune">{{ reponse.text }}</p>
            </template>
        </div>
    </details>
</template>
