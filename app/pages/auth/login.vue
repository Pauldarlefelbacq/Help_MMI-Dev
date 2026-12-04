<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Connexion · HelpMMI' })

const { login } = useAuth()
const route = useRoute()

const form = reactive({ mail: '', password: '' })
const errors = reactive<{ mail?: string, password?: string }>({})
const formError = ref('')
const loading = ref(false)

// Une erreur disparaît dès que l'utilisateur corrige le champ concerné.
watch(() => form.mail, () => delete errors.mail)
watch(() => form.password, () => delete errors.password)

// Message affiché après une inscription réussie (?registered=1)
const justRegistered = computed(() => route.query.registered === '1')

function validate() {
    errors.mail = validateEmail(form.mail)
    errors.password = validateRequired(form.password, 'Renseigne ton mot de passe.')
    return !errors.mail && !errors.password
}

async function onSubmit() {
    formError.value = ''
    if (!validate()) return

    loading.value = true
    try {
        await login({ mail: form.mail.trim(), password: form.password })
        // Redirection uniquement vers une route interne
        const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') && !route.query.redirect.startsWith('//')
            ? route.query.redirect
            : '/'
        await navigateTo(redirect, { replace: true })
    }
    catch (err) {
        const { message, fields } = parseApiError(err, { 401: 'Email ou mot de passe incorrect.' })
        errors.mail = firstFieldError(fields, 'mail')
        errors.password = firstFieldError(fields, 'password')
        formError.value = message
        form.password = ''
    }
    finally {
        loading.value = false
    }
}
</script>

<template>
    <LayoutHeader title="Connexion" back-to="/auth/bienvenue" />

    <LayoutBaseIntroCard
        eyebrow="Heureux de te revoir"
        title="Reprends là où tu t’étais arrêté·e."
        text="Tes aides et tes favoris t’attendent."
        image="/images/etudiante-casque.png"
    />

    <FormAlert v-if="justRegistered && !formError" variant="success">
        Ton compte a bien été créé. Connecte-toi pour continuer.
    </FormAlert>
    <FormAlert v-if="formError">{{ formError }}</FormAlert>

    <form class="flex w-full flex-col gap-4" novalidate @submit.prevent="onSubmit">
        <FormField
            v-model="form.mail"
            name="mail"
            type="email"
            label="Email universitaire"
            icon="/icons/mail.svg"
            placeholder="prenom.nom@edu.univ-fcomte.fr"
            autocomplete="email"
            required
            :error="errors.mail"
        />
        <FormField
            v-model="form.password"
            name="password"
            type="password"
            label="Mot de passe"
            icon="/icons/profil.svg"
            autocomplete="current-password"
            required
            :error="errors.password"
        />

        <div class="flex justify-end">
            <NuxtLink to="/auth/mot-de-passe-oublie" class="no-underline hover:underline">Mot de passe oublié ?</NuxtLink>
        </div>

        <LayoutBaseButton type="submit" arrow :loading="loading">
            Se connecter
        </LayoutBaseButton>
    </form>

    <p class="body flex justify-center gap-[6px] text-gris-600">
        Pas encore de compte ?
        <NuxtLink to="/auth/register" class="no-underline hover:underline">S’inscrire</NuxtLink>
    </p>
</template>
