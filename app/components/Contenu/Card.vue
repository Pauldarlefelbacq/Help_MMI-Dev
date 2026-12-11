<script setup lang="ts">
import type { TextContent } from '~/types/types'

interface Props {
    contenu: TextContent
    busy?: boolean
}
const props = defineProps<Props>()
defineEmits<{ toggleFavorite: [contenu: TextContent] }>()

// Un contenu n'a qu'un champ `text` : 1re ligne = titre, le reste = extrait.
const lignes = computed(() => props.contenu.text.trim().split('\n'))
const titre = computed(() => lignes.value[0] ?? '')
const extrait = computed(() => lignes.value.slice(1).join(' ').trim())
</script>

<template>
    <article class="flex w-full items-start gap-3 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <div class="flex min-w-0 flex-1 flex-col gap-1">
            <h3 class="line-clamp-2 text-prune">{{ titre }}</h3>
            <p v-if="extrait" class="body line-clamp-2 text-gris-600">{{ extrait }}</p>
            <LayoutBaseListenButton :text="contenu.text" />
        </div>
        <button
            type="button"
            class="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-m text-xl hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet disabled:opacity-60"
            :class="contenu.isFavorite ? 'text-violet' : 'text-gris-600'"
            :aria-pressed="contenu.isFavorite"
            :aria-label="contenu.isFavorite ? `Retirer « ${titre} » des favoris` : `Ajouter « ${titre} » aux favoris`"
            :disabled="busy"
            @click="$emit('toggleFavorite', contenu)"
        >
            <span aria-hidden="true">{{ contenu.isFavorite ? '♥' : '♡' }}</span>
        </button>
    </article>
</template>
