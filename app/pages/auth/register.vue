<script setup lang="ts">
import type { PageIut, RegisterRequest } from '~/types/types'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Créer un compte · HelpMMI' })

const api = useApi()
const { register, login } = useAuth()
const preferences = usePreferences()

// Parcours de la maquette : 1/3 Compte → Tes données → 2/3 Profil → 3/3 Besoins
type Step = 'compte' | 'donnees' | 'profil' | 'besoins'
const steps: Record<Step, { title: string, number?: number, label?: string, prev?: Step }> = {
    compte: { title: 'Créer un compte', number: 1, label: 'Ton compte' },
    donnees: { title: 'Tes données', prev: 'compte' },
    profil: { title: 'Ton profil MMI', number: 2, label: 'Ton profil', prev: 'donnees' },
    besoins: { title: 'Tes besoins', number: 3, label: 'Ce qui t’amène', prev: 'profil' },
}

type Field = 'prenom' | 'nom' | 'mail' | 'password' | 'cgu' | 'anneeEtude' | 'specialite' | 'idIut'
const COMPTE_FIELDS: Field[] = ['prenom', 'nom', 'mail', 'password', 'cgu']
const API_FIELDS: Field[] = ['prenom', 'nom', 'mail', 'password', 'anneeEtude', 'specialite', 'idIut']

const step = ref<Step>('compte')
const stepHeading = ref<HTMLElement | null>(null)

// Données envoyées à l'API
const form = reactive({
    prenom: '',
    nom: '',
    mail: '',
    password: '',
    cgu: false,
    anneeEtude: undefined as RegisterRequest['anneeEtude'] | undefined,
    specialite: null as string | null,
    idIut: null as number | null,
})
// Préférences locales (non prévues par l'API), enregistrées sur l'appareil à la fin
const local = reactive({ ...defaultPreferences(), ...preferences.value })

const errors = reactive<Partial<Record<Field, string>>>({})
const formError = ref('')
const loading = ref(false)

for (const key of Object.keys(form) as Field[]) {
    watch(() => form[key], () => delete errors[key])
}

const annees: { value: RegisterRequest['anneeEtude'], label: string, description: string }[] = [
    { value: 1, label: 'BUT 1', description: 'S1–S2' },
    { value: 2, label: 'BUT 2', description: 'S3–S4' },
    { value: 3, label: 'BUT 3', description: 'S5–S6' },
]
const specialites = [
    { value: 'Création numérique', description: 'Design graphique, motion, 3D et audiovisuel.' },
    { value: 'Développement web & dispositifs interactifs', description: 'Sites, applications et expériences interactives.' },
    { value: 'Stratégie de com & design d’expérience', description: 'Expérience utilisateur et communication digitale.' },
]
const situations = [
    'Boursier·e',
    'Alternant·e',
    'Étudiant·e international·e',
    'En situation de handicap',
    'Je travaille à côté',
    'Je vis seul·e',
]
const besoins = [
    { value: 'logement', label: 'Trouver ou payer un logement', icon: '/icons/besoins/logement.svg' },
    { value: 'finances', label: 'Financer mes études', icon: '/icons/besoins/finances.svg' },
    { value: 'sante', label: 'Me soigner', icon: '/icons/besoins/sante.svg' },
    { value: 'stress', label: 'Gérer mon stress', icon: '/icons/besoins/stress.svg' },
    { value: 'deplacement', label: 'Me déplacer', icon: '/icons/besoins/deplacement.svg' },
    { value: 'stage', label: 'Stage ou alternance', icon: '/icons/besoins/stage.svg' },
    { value: 'campus', label: 'M’intégrer au campus', icon: '/icons/besoins/campus.svg' },
    { value: 'urgence', label: 'J’ai une urgence', icon: '/icons/besoins/urgence.svg' },
]

// La spécialité se choisit à partir du BUT 2 (S3)
const showSpecialite = computed(() => (form.anneeEtude ?? 0) >= 2)
watch(showSpecialite, (visible) => {
    if (!visible) form.specialite = null
})

const { data: iuts, status: iutsStatus } = await useAsyncData('iuts', () =>
    api<PageIut>('/api/iuts', { query: { pageSize: 100 } }),
)

function clearErrors() {
    for (const key of Object.keys(errors) as Field[]) delete errors[key]
    formError.value = ''
}

async function goTo(target: Step) {
    step.value = target
    await nextTick()
    window.scrollTo({ top: 0 })
    stepHeading.value?.focus()
}

function goBack() {
    const prev = steps[step.value].prev
    if (prev) goTo(prev)
}

// Étape 1/3
function onSubmitCompte() {
    clearErrors()
    errors.prenom = validateRequired(form.prenom, 'Renseigne ton prénom.')
    errors.nom = validateRequired(form.nom, 'Renseigne ton nom.')
    errors.mail = validateEmail(form.mail)
    errors.password = validateNewPassword(form.password)
    errors.cgu = form.cgu ? undefined : 'Tu dois accepter les conditions pour continuer.'
    if (COMPTE_FIELDS.every(key => !errors[key])) goTo('donnees')
}

// Tes données
function onSubmitDonnees(essentielSeulement: boolean) {
    if (essentielSeulement) {
        local.aidesPersonnalisees = false
        local.notifications = false
        local.statistiques = false
    }
    // Sans consentement, on ne garde aucune information sensible
    if (!local.aidesPersonnalisees) local.situation = []
    goTo('profil')
}

// Étape 2/3
function onSubmitProfil() {
    clearErrors()
    if (!form.anneeEtude) {
        errors.anneeEtude = 'Choisis ton année d’étude.'
        return
    }
    goTo('besoins')
}

// Étape 3/3 : création du compte
async function onSubmitBesoins(passer: boolean) {
    clearErrors()
    if (passer) local.besoins = []

    const credentials = { mail: form.mail.trim(), password: form.password }
    const body: RegisterRequest = {
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        ...credentials,
        anneeEtude: form.anneeEtude!,
        specialite: form.specialite,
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
        for (const key of API_FIELDS) errors[key] = firstFieldError(fields, key)
        if (status === 409) errors.mail = message
        formError.value = message
        // On revient à l'étape qui contient le champ en erreur
        if (COMPTE_FIELDS.some(key => errors[key])) await goTo('compte')
        else if (errors.anneeEtude || errors.specialite || errors.idIut) await goTo('profil')
        loading.value = false
        return
    }

    preferences.value = { ...local }

    try {
        await login(credentials)
        await navigateTo('/', { replace: true })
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
        :title="steps[step].title"
        :back-to="step === 'compte' ? '/auth/bienvenue' : undefined"
        :show-back="step !== 'compte'"
        @back="goBack"
    />

    <FormSteps v-if="steps[step].number" :current="steps[step].number!" :total="3" :label="steps[step].label" />

    <FormAlert v-if="formError">{{ formError }}</FormAlert>

    <!-- 1/3 · Compte -->
    <form v-if="step === 'compte'" class="flex w-full flex-col gap-4" novalidate @submit.prevent="onSubmitCompte">
        <h1 ref="stepHeading" tabindex="-1" class="sr-only">Créer un compte, étape 1 sur 3</h1>

        <LayoutBaseIntroCard
            eyebrow="Bienvenue dans HelpMMI"
            title="Ton quotidien étudiant, plus simple."
            text="Moins d’une minute pour créer ton espace."
            image="/images/groupe-entraide.png"
        />

        <div class="flex w-full gap-[10px]">
            <FormField v-model="form.prenom" name="prenom" label="Prénom" autocomplete="given-name" required :error="errors.prenom" />
            <FormField v-model="form.nom" name="nom" label="Nom" autocomplete="family-name" required :error="errors.nom" />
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

    <!-- Tes données -->
    <div v-else-if="step === 'donnees'" class="flex w-full flex-col gap-[18px]">
        <div class="flex flex-col items-center gap-[10px] text-center">
            <span class="flex size-[72px] items-center justify-center rounded-l bg-violet-50">
                <img src="/icons/bouclier.svg" alt="" class="size-9">
            </span>
            <h1 ref="stepHeading" tabindex="-1" class="text-prune outline-none">Tes données t’appartiennent</h1>
            <p class="leading-[22px] text-gris-600">
                HelpMMI peut te demander des infos sensibles (bourse, santé, handicap). Tu choisis ce que tu partages, et tu peux changer d’avis à tout moment.
            </p>
        </div>

        <div class="flex w-full flex-col rounded-l bg-white px-4 py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <FormSwitch
                label="Ton compte"
                description="Nom, email universitaire : pour te connecter et sauvegarder tes favoris."
                locked
            />
            <FormSwitch
                v-model="local.aidesPersonnalisees"
                label="Aides personnalisées"
                description="Ta situation (boursier·e, logement, handicap…) pour te proposer les bonnes aides. Reste sur ton téléphone."
            />
            <FormSwitch
                v-model="local.notifications"
                label="Notifications"
                description="Dates limites, nouvelles aides, événements du campus."
            />
            <FormSwitch
                v-model="local.statistiques"
                label="Statistiques anonymes"
                description="Nous aider à améliorer l’app, sans jamais t’identifier."
            />
        </div>

        <ul class="flex w-full flex-col gap-2 rounded-l bg-mint-weak p-4">
            <li v-for="engagement in ['Jamais vendues ni partagées à des fins commerciales', 'Hébergées dans l’Union européenne', 'Supprimables en un clic depuis ton profil']" :key="engagement" class="body flex gap-[10px] text-prune">
                <img src="/icons/valider-menthe.svg" alt="" class="size-4 shrink-0">
                {{ engagement }}
            </li>
        </ul>

        <LayoutBaseButton arrow @click="onSubmitDonnees(false)">Accepter et continuer</LayoutBaseButton>
        <LayoutBaseButton variant="secondary" @click="onSubmitDonnees(true)">Seulement l’essentiel</LayoutBaseButton>
    </div>

    <!-- 2/3 · Profil -->
    <form v-else-if="step === 'profil'" class="flex w-full flex-col gap-[18px]" novalidate @submit.prevent="onSubmitProfil">
        <h1 ref="stepHeading" tabindex="-1" class="sr-only">Créer un compte, étape 2 sur 3</h1>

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

        <fieldset v-if="showSpecialite" class="flex flex-col gap-[10px]">
            <legend class="mb-[18px] flex flex-col gap-1">
                <h2 class="text-prune">Ta spécialité</h2>
                <span class="body text-gris-600">Le parcours que tu suis depuis le S3.</span>
            </legend>
            <FormRadioCard
                v-for="specialite in specialites"
                :key="specialite.value"
                v-model="form.specialite"
                name="specialite"
                :value="specialite.value"
                :label="specialite.value"
                :description="specialite.description"
            />
            <p v-if="errors.specialite" class="body text-corail-strong">{{ errors.specialite }}</p>
        </fieldset>

        <fieldset class="flex flex-col gap-[10px]">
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
            <FormRadioCard v-model="form.idIut" name="idIut" :value="null" label="Autre site" description="Je choisirai plus tard" />
            <p v-if="errors.idIut" class="body text-corail-strong">{{ errors.idIut }}</p>
        </fieldset>

        <fieldset v-if="local.aidesPersonnalisees" class="flex flex-col">
            <legend class="mb-[18px] flex flex-col gap-1">
                <h2 class="text-prune">Ta situation</h2>
                <span class="body text-gris-600">Plusieurs choix possibles, tu pourras changer plus tard.</span>
            </legend>
            <div class="flex flex-wrap gap-2">
                <FormChip
                    v-for="situation in situations"
                    :key="situation"
                    v-model="local.situation"
                    name="situation"
                    :value="situation"
                    :label="situation"
                />
            </div>
        </fieldset>

        <LayoutBaseButton type="submit" arrow>Continuer</LayoutBaseButton>
    </form>

    <!-- 3/3 · Besoins -->
    <form v-else class="flex w-full flex-col gap-[18px]" novalidate @submit.prevent="onSubmitBesoins(false)">
        <h1 ref="stepHeading" tabindex="-1" class="sr-only">Créer un compte, étape 3 sur 3</h1>

        <fieldset class="flex flex-col">
            <legend class="mb-[18px] flex flex-col gap-1">
                <h2 class="text-prune">Qu’est-ce qui t’amène aujourd’hui ?</h2>
                <span class="body text-gris-600">Choisis tout ce qui te concerne. On te montrera d’abord ces aides.</span>
            </legend>
            <div class="grid grid-cols-2 gap-[10px]">
                <FormCheckCard
                    v-for="besoin in besoins"
                    :key="besoin.value"
                    v-model="local.besoins"
                    name="besoins"
                    :value="besoin.value"
                    :label="besoin.label"
                    :icon="besoin.icon"
                />
            </div>
        </fieldset>

        <div class="flex items-center gap-3 rounded-l bg-mint-weak p-[14px]">
            <span class="flex size-[38px] shrink-0 items-center justify-center rounded-m bg-white">
                <img src="/icons/livret.svg" alt="" class="size-5">
            </span>
            <FormSwitch
                v-model="local.lectureFacilitee"
                label="Lecture facilitée"
                description="Texte plus grand et plus espacé (dyslexie, malvoyance)."
            />
        </div>

        <LayoutBaseButton type="submit" arrow :loading="loading">C’est parti !</LayoutBaseButton>
        <button
            type="button"
            class="body mx-auto cursor-pointer font-semibold text-gris-600 hover:underline disabled:opacity-60"
            :disabled="loading"
            @click="onSubmitBesoins(true)"
        >
            Passer cette étape
        </button>
    </form>
</template>
