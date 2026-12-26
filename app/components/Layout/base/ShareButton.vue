<script setup lang="ts">
/** Feuille de partage du téléphone, sinon copie du lien de la page. */
interface Props {
    title: string
    label: string
}
const props = defineProps<Props>()

const copie = ref(false)
async function partager() {
    const url = window.location.href
    try {
        if (navigator.share) {
            await navigator.share({ title: props.title, text: `${props.title} – HelpMMI`, url })
            return
        }
        await navigator.clipboard.writeText(url)
        copie.value = true
    }
    catch {
        // Partage annulé par l'utilisateur : rien à faire.
    }
}
</script>

<template>
    <button
        type="button"
        class="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-m border border-violet-100 bg-white hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet"
        :aria-label="label"
        @click="partager"
    >
        <span class="size-5 bg-prune" :style="{ maskImage: `url(/icons/menu/${copie ? 'valider' : 'partager'}.svg)`, maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
        <span class="sr-only" role="status">{{ copie ? 'Lien copié.' : '' }}</span>
    </button>
</template>
