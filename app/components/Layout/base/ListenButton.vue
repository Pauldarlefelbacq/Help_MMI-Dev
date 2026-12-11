<script setup lang="ts">
/**
 * Bouton « Écouter » : lit un texte à voix haute avec la synthèse vocale du navigateur.
 * Il n'apparaît que si l'option « Lecture à voix haute » est activée dans le profil.
 * À placer sur chaque fiche : <LayoutBaseListenButton :text="fiche.text" />
 */
interface Props {
    text: string
}
const props = defineProps<Props>()

const preferences = usePreferences()
const speaking = ref(false)
const supported = ref(false)

onMounted(() => {
    supported.value = 'speechSynthesis' in window
})
onBeforeUnmount(() => {
    if (speaking.value) window.speechSynthesis.cancel()
})

function toggle() {
    if (speaking.value) {
        window.speechSynthesis.cancel()
        speaking.value = false
        return
    }
    const utterance = new SpeechSynthesisUtterance(props.text)
    utterance.lang = 'fr-FR'
    utterance.onend = () => { speaking.value = false }
    utterance.onerror = () => { speaking.value = false }
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
    speaking.value = true
}
</script>

<template>
    <button
        v-if="preferences.lectureVoixHaute && supported"
        type="button"
        class="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-violet-50 px-[14px] py-[9px] text-[0.813rem] font-semibold text-violet hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
        :aria-pressed="speaking"
        @click="toggle"
    >
        <span aria-hidden="true">{{ speaking ? '■' : '▶' }}</span>
        {{ speaking ? 'Arrêter la lecture' : 'Écouter' }}
    </button>
</template>
