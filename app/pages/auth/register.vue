<script setup lang="ts">
import type { PageIut, RegisterRequest } from '~/types/types'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Créer un compte · HelpMMI' })

const api = useApi()
const { register, login } = useAuth()

type Field = 'prenom' | 'nom' | 'mail' | 'password' | 'cgu' | 'anneeEtude' | 'idIut'
const STEP_1_FIELDS: Field[] = ['prenom', 'nom', 'mail', 'password', 'cgu']

const step = ref<1 | 2>(1)
const stepHeading = ref<HTMLElement | null>(null)

const form = reactive({
    prenom: '',
    nom: '',
    mail: '',
    password: '',
    cgu: false,
    anneeEtude: undefined as RegisterRequest['anneeEtude'] | undefined,
    idIut: null as number | null,
})
const errors = reactive<Partial<Record<Field, string>>>({})
const formError = ref('')
const loading = ref(false)

// Une erreur disparaît dès que l'utilisateur corrige le champ concerné.
for (const key of Object.keys(form) as Field[]) {
    watch(() => form[key], () => delete errors[key])
}

const annees: { value: RegisterRequest['anneeEtude'], label: string, description: string }[] = [
    { value: 1, label: 'BUT 1', description: 'S1–S2' },
    { value: 2, label: 'BUT 2', description: 'S3–S4' },
    { value: 3, label: 'BUT 3', description: 'S5–S6' },
]

const { data: iuts, status: iutsStatus } = await useAsyncData('iuts', () =>
    api<PageIut>('/api/iuts', { query: { pageSize: 100 } }),
)

function clearErrors() {
    for (const key of Object.keys(errors) as Field[]) delete errors[key]
    formError.value = ''
}

function validateStep1() {
    errors.prenom = validateRequired(form.prenom, 'Renseigne ton prénom.')
    errors.nom = validateRequired(form.nom, 'Renseigne ton nom.')
    errors.mail = validateEmail(form.mail)
    errors.password = validateNewPassword(form.password)
    errors.cgu = form.cgu ? undefined : 'Tu dois accepter les conditions pour continuer.'
    return STEP_1_FIELDS.every(key => !errors[key])
}

async function goToStep(target: 1 | 2) {
    step.value = target
    await nextTick()
    window.scrollTo({ top: 0 })
    stepHeading.value?.focus()
}

function onSubmitStep1() {
    clearErrors()
    if (validateStep1()) goToStep(2)
}

async function onSubmitStep2() {
    clearErrors()
    if (!form.anneeEtude) {
        errors.anneeEtude = 'Choisis ton année d’étude.'
        return
    }

    const credentials = { mail: form.mail.trim(), password: form.password }
    const body: RegisterRequest = {
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        ...credentials,
        anneeEtude: form.anneeEtude,
        idIut: form.idIut,
    }

    loading.value = true
    try {
        await register(body)
    }
    catch (err) {
        const { status, message, fields } = parseApiError(err, {
            409: 'Un compte existe déjà avec cette adresse email.',
        })
        for (const key of ['prenom', 'nom', 'mail', 'password', 'anneeEtude', 'idIut'] as Field[]) {
            errors[key] = firstFieldError(fields, key)
        }
        if (status === 409) errors.mail = message
        formError.value = message
        // Les erreurs de l'étape 1 obligent à revenir en arrière
        if (STEP_1_FIELDS.some(key => errors[key])) await goToStep(1)
        loading.value = false
        return
    }

    // Compte créé : on ouvre la session. En cas d'échec, l'utilisateur se connecte manuellement.
    try {
        await login(credentials)
        await navigateTo('/profil', { replace: true })
    }
    catch {
        await navigateTo({ path: '/auth/login', query: { registered: '1' } }, { replace: true })
    }
    finally {
        loading.value = false
    }
}
</script>

<template>
    <LayoutHeader
        :title="step === 1 ? 'Créer un compte' : 'Ton profil MMI'"
        :back-to="step === 1 ? '/auth/login' : undefined"
        :show-back="step === 2"
        @back="goToStep(1)"
    />

    <FormSteps :current="step" :total="2" :label="step === 1 ? 'Ton compte' : 'Ton profil'" />

    <FormAlert v-if="formError">{{ formError }}</FormAlert>

    <!-- Étape 1 : compte -->
    <form v-if="step === 1" class="flex w-full flex-col gap-4" novalidate @submit.prevent="onSubmitStep1">
        <h1 ref="stepHeading" tabindex="-1" class="sr-only">Créer un compte, étape 1 sur 2</h1>

        <LayoutBaseIntroCard
            eyebrow="Bienvenue dans HelpMMI"
            title="Ton quotidien étudiant, plus simple."
            text="Moins d’une minute pour créer ton espace."
            image="/images/groupe-entraide.png"
        />

        <div class="flex w-full gap-[10px]">
            <FormField
                v-model="form.prenom"
                name="prenom"
                label="Prénom"
                autocomplete="given-name"
                required
                :error="errors.prenom"
            />
            <FormField
                v-model="form.nom"
                name="nom"
                label="Nom"
                autocomplete="family-name"
                required
                :error="errors.nom"
            />
        </div>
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
            autocomplete="new-password"
            required
            :error="errors.password"
        />
        <FormPasswordStrength :password="form.password" />

        <FormCheckbox v-model="form.cgu" name="cgu" required :error="errors.cgu">
            J’accepte les conditions d’utilisation et la politique de confidentialité.
        </FormCheckbox>

        <LayoutBaseButton type="submit" arrow>Continuer</LayoutBaseButton>

        <p class="body flex justify-center gap-[6px] text-gris-600">
            Déjà un compte ?
            <NuxtLink to="/auth/login" class="no-underline hover:underline">Se connecter</NuxtLink>
        </p>
    </form>

    <!-- Étape 2 : profil -->
    <form v-else class="flex w-full flex-col gap-[18px]" novalidate @submit.prevent="onSubmitStep2">
        <h1 ref="stepHeading" tabindex="-1" class="sr-only">Créer un compte, étape 2 sur 2</h1>

        <fieldset class="flex flex-col gap-[18px]" :aria-describedby="errors.anneeEtude ? 'annee-error' : undefined">
            <legend class="mb-[18px] flex flex-col gap-1">
                <h2 class="text-prune">En quelle année es-tu ?</h2>
                <span class="body text-gris-600">On adapte les aides et les check-lists à ta promo.</span>
            </legend>
            <div class="flex gap-2">
                <FormRadioCard
                    v-for="annee in annees"
                    :key="annee.value"
                    v-model="form.anneeEtude"
                    name="anneeEtude"
                    variant="tile"
                    :value="annee.value"
                    :label="annee.label"
                    :description="annee.description"
                />
            </div>
            <p v-if="errors.anneeEtude" id="annee-error" class="body text-corail-strong">{{ errors.anneeEtude }}</p>
        </fieldset>

        <fieldset class="flex flex-col gap-[10px]" :aria-describedby="errors.idIut ? 'iut-error' : undefined">
            <legend class="mb-[18px] flex flex-col gap-1">
                <h2 class="text-prune">Où étudies-tu ?</h2>
                <span class="body text-gris-600">Ta carte du campus et tes contacts seront ceux de ton site.</span>
            </legend>

            <p v-if="iutsStatus === 'pending'" class="body text-gris-600">Chargement des IUT…</p>
            <p v-else-if="iutsStatus === 'error'" class="body text-corail-strong">
                Impossible de charger la liste des IUT. Tu pourras choisir ton site plus tard.
            </p>
            <template v-else>
                <FormRadioCard
                    v-for="iut in iuts?.items"
                    :key="iut.id"
                    v-model="form.idIut"
                    name="idIut"
                    :value="iut.id"
                    :label="iut.nom"
                />
            </template>
            <FormRadioCard
                v-model="form.idIut"
                name="idIut"
                :value="null"
                label="Autre site"
                description="Je choisirai plus tard"
            />
            <p v-if="errors.idIut" id="iut-error" class="body text-corail-strong">{{ errors.idIut }}</p>
        </fieldset>

        <LayoutBaseButton type="submit" arrow :loading="loading">Créer mon compte</LayoutBaseButton>
    </form>
</template>
