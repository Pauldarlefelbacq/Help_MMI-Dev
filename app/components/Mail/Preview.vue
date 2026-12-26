<script setup lang="ts">
interface Props {
    destinataire: string
    objet: string
    corps: string
}
const props = defineProps<Props>()

// Les passages [entre crochets] sont mis en évidence.
const morceaux = computed(() => props.corps.split(/(\[[^\]]*\])/))
const etat = ref<'' | 'copie' | 'echec'>('')

async function copier() {
    try {
        await navigator.clipboard.writeText(props.corps)
        etat.value = 'copie'
    }
    catch {
        etat.value = 'echec'
    }
}
</script>

<template>
    <div class="flex w-full flex-col gap-3">
        <article class="overflow-hidden rounded-l bg-white shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <p class="body border-b border-gris-300 px-4 py-3 text-prune"><span class="text-gris-600">À </span>{{ destinataire }}</p>
            <p class="body border-b border-gris-300 px-4 py-3 font-semibold text-prune"><span class="font-normal text-gris-600">Objet </span>{{ objet }}</p>
            <p class="body whitespace-pre-line px-4 py-4 text-prune"><template v-for="(morceau, i) in morceaux" :key="i"><strong v-if="morceau.startsWith('[')" class="text-violet">{{ morceau }}</strong><template v-else>{{ morceau }}</template></template></p>
        </article>
        <p class="body text-gris-600">Remplace les passages en violet avant d’envoyer.</p>
        <LayoutBaseButton @click="copier">Copier le message</LayoutBaseButton>
        <a class="body text-center" :href="`mailto:?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`">Ouvrir dans ma messagerie</a>
        <p class="body text-center text-gris-600" role="status">{{ etat === 'copie' ? 'Message copié.' : etat === 'echec' ? 'Copie impossible : sélectionne le texte à la main.' : '' }}</p>
    </div>
</template>
