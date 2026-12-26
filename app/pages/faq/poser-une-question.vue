<script setup lang="ts">
useSeoMeta({ title: 'Poser une question · HelpMMI' })

const { poser } = useFaq()

const question = ref('')
const erreur = ref('')
const message = ref('')
const envoyee = ref(false)
const busy = ref(false)

async function envoyer() {
    erreur.value = ''
    message.value = ''
    const text = question.value.trim()
    if (!text) {
        erreur.value = 'Écris ta question avant de l’envoyer.'
        return
    }
    busy.value = true
    try {
        await poser(text)
        envoyee.value = true
        clearNuxtData('faq-questions')
    }
    catch (err) {
        const { fields, message: texte } = parseApiError(err)
        erreur.value = fields.text?.[0] ?? ''
        if (!erreur.value) message.value = texte
    }
    finally {
        busy.value = false
    }
}
</script>

<template>
    <LayoutHeader title="Poser une question" back-to="/faq" />

    <template v-if="envoyee">
        <FormAlert variant="success">Ta question est publiée dans la FAQ.</FormAlert>
        <LayoutBaseButton to="/faq">Retour à la FAQ</LayoutBaseButton>
    </template>
    <form v-else class="flex flex-col gap-4" novalidate @submit.prevent="envoyer">
        <h1 class="text-prune">On t’aide à trouver la réponse</h1>
        <FormTextarea v-model="question" label="Ta question" name="question" :maxlength="300" :error="erreur" />
        <p class="body text-gris-600">Ta question sera visible de tout le monde, sans ton nom.</p>
        <FormAlert v-if="message">{{ message }}</FormAlert>
        <LayoutBaseButton type="submit" :loading="busy">Envoyer ma question</LayoutBaseButton>
    </form>
</template>
