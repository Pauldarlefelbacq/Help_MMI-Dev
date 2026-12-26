<script setup lang="ts">
interface Props {
    idContenu: number
}
const props = defineProps<Props>()

const api = useApi()
const id = useId()
const texte = ref('')
const envoi = ref(false)
const message = ref<{ type: 'success' | 'error', text: string } | null>(null)

async function envoyer() {
    message.value = null
    if (!texte.value.trim()) {
        message.value = { type: 'error', text: 'Décris le problème avant d’envoyer.' }
        return
    }
    envoi.value = true
    try {
        await api(`/api/contenus/${props.idContenu}/signalements`, { method: 'POST', body: { text: texte.value.trim() } })
        texte.value = ''
        message.value = { type: 'success', text: 'Merci, ton signalement est envoyé.' }
    }
    catch (err) {
        const { message: text, fields } = parseApiError(err)
        message.value = { type: 'error', text: firstFieldError(fields, 'text') ?? text }
    }
    finally {
        envoi.value = false
    }
}
</script>

<template>
    <details class="rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
        <summary class="body cursor-pointer font-semibold text-prune">Signaler un problème</summary>
        <form class="mt-3 flex flex-col gap-3" novalidate @submit.prevent="envoyer">
            <label :for="id" class="sr-only">Description du problème</label>
            <textarea :id="id" v-model="texte" rows="3" placeholder="Qu’est-ce qui ne va pas ?" class="w-full rounded-m border border-gris-300 px-4 py-3 text-[0.938rem] text-prune outline-none focus:border-violet" />
            <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
            <LayoutBaseButton type="submit" variant="secondary" :loading="envoi">Envoyer</LayoutBaseButton>
        </form>
    </details>
</template>
