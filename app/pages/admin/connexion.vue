<script setup lang="ts">
definePageMeta({ layout: false })
useSeoMeta({ title: 'Connexion · Back-office HelpMMI' })

const route = useRoute()
const { user, login, logout, fetchMe } = useAuth()

const form = reactive({ mail: '', password: '' })
const errors = reactive<{ mail?: string, password?: string }>({})
const formError = ref('')
const loading = ref(false)

watch(() => form.mail, () => delete errors.mail)
watch(() => form.password, () => delete errors.password)

// Session déjà ouverte : un admin entre directement, un étudiant voit un refus.
await fetchMe()
const isAdmin = computed(() => Boolean(user.value?.isAdmin && user.value.idIut))
const redirectTo = computed(() => {
    const r = route.query.redirect
    return typeof r === 'string' && r.startsWith('/admin') && !r.startsWith('//') ? r : '/admin'
})
if (isAdmin.value) await navigateTo(redirectTo.value, { replace: true })

async function onSubmit() {
    formError.value = ''
    errors.mail = validateEmail(form.mail)
    errors.password = validateRequired(form.password, 'Renseigne ton mot de passe.')
    if (errors.mail || errors.password) return

    loading.value = true
    try {
        const account = await login({ mail: form.mail.trim(), password: form.password })
        if (!account.isAdmin || !account.idIut) {
            // Pas de session étudiante ouverte depuis l'espace administrateur.
            await logout()
            formError.value = 'Ce compte n’a pas accès à l’espace administrateur.'
            form.password = ''
            return
        }
        await navigateTo(redirectTo.value, { replace: true })
    }
    catch (err) {
        const { message, fields } = parseApiError(err, { 401: 'Adresse e-mail ou mot de passe incorrect.' })
        errors.mail = firstFieldError(fields, 'mail')
        errors.password = firstFieldError(fields, 'password')
        formError.value = message
        form.password = ''
    }
    finally {
        loading.value = false
    }
}

async function switchAccount() {
    await logout()
}

const avantages = [
    'Une mise à jour, visible tout de suite par les étudiants',
    'Les questions et signalements arrivent au même endroit',
    'Les comptes étudiants de votre IUT au même endroit',
]
</script>

<template>
    <div class="flex min-h-dvh bg-background">
        <!-- Colonne de présentation -->
        <section class="hidden w-[43%] flex-col justify-between bg-violet p-10 text-white lg:flex">
            <div class="flex items-center gap-3">
                <img src="/icons/logo-symbole.svg" alt="" class="size-12">
                <span class="flex flex-col">
                    <span class="text-2xl font-extrabold leading-none text-white">HelpMMI</span>
                    <span class="text-[0.64rem] font-medium text-violet-100">Toutes tes aides en un clic</span>
                </span>
            </div>
            <div class="flex flex-col gap-4">
                <p class="title text-white">L’espace administrateur de HelpMMI</p>
                <p class="text-violet-100">Mettez à jour les contacts, le livret et les aides de votre département, sans écrire une ligne de code.</p>
                <ul class="flex flex-col gap-3">
                    <li v-for="item in avantages" :key="item" class="body flex items-center gap-3 text-white">
                        <span class="flex size-6 shrink-0 items-center justify-center rounded-s bg-white/20">
                            <img src="/icons/valider-blanc.svg" alt="" class="size-[14px]">
                        </span>
                        {{ item }}
                    </li>
                </ul>
            </div>
            <p class="text-xs font-semibold text-violet-100">HelpMMI · back-office</p>
        </section>

        <!-- Formulaire -->
        <main class="flex flex-1 items-center justify-center p-6">
            <div class="flex w-full max-w-[440px] flex-col gap-5 rounded-xl bg-white p-8 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
                <div class="flex flex-col gap-1">
                    <h1 class="text-prune">Connexion</h1>
                    <p class="body text-gris-600">Réservé au secrétariat et à la scolarité du département.</p>
                </div>

                <template v-if="user && !isAdmin">
                    <FormAlert>Vous êtes connecté·e en tant que {{ user.prenom }} {{ user.nom }}, qui n’a pas accès à l’espace administrateur.</FormAlert>
                    <LayoutBaseButton variant="secondary" @click="switchAccount">Changer de compte</LayoutBaseButton>
                    <NuxtLink to="/" class="mx-auto no-underline hover:underline">Retour à l’application</NuxtLink>
                </template>

                <form v-else class="flex flex-col gap-4" novalidate @submit.prevent="onSubmit">
                    <FormAlert v-if="formError">{{ formError }}</FormAlert>
                    <AdminInput v-model="form.mail" label="Adresse e-mail" type="email" autocomplete="email" placeholder="prenom.nom@universite.fr" required :error="errors.mail" />
                    <FormField v-model="form.password" name="password" type="password" label="Mot de passe" autocomplete="current-password" required :error="errors.password" />
                    <LayoutBaseButton type="submit" arrow :loading="loading">Se connecter</LayoutBaseButton>
                    <div class="flex gap-3 rounded-m bg-violet-50 p-4">
                        <span class="size-5 shrink-0 bg-violet" :style="{ maskImage: 'url(/icons/alerte.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                        <p class="body text-prune">Un compte = un espace. Votre espace est celui de l’IUT rattaché à votre compte.</p>
                    </div>
                </form>
            </div>
        </main>
    </div>
</template>
