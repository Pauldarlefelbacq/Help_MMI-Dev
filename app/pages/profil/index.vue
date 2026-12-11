<script setup lang="ts">
import type { Iut, PageTextContent, Sponsorship } from '~/types/types'

useSeoMeta({ title: 'Mon espace · HelpMMI' })

const api = useApi()
const { user, logout } = useAuth()
const preferences = usePreferences()

// Données réelles de l'API : IUT, nombre de favoris, parrainages
const [{ data: iut }, { data: favoris }, { data: parrainages }] = await Promise.all([
    useAsyncData('profil-iut', () =>
        user.value?.idIut ? api<Iut>(`/api/iuts/${user.value.idIut}`) : Promise.resolve(null),
    { watch: [() => user.value?.idIut] }),
    useAsyncData('profil-favoris', () => api<PageTextContent>('/api/me/favoris', { query: { pageSize: 1 } })),
    useAsyncData('profil-parrainages', () => api<Sponsorship[]>('/api/me/parrainages')),
])

const badges = computed(() => {
    if (!user.value) return []
    const list = [anneeLabel(user.value.anneeEtude), iut.value?.nom, user.value.isAdmin ? 'Admin' : null]
    // La situation n'est affichée que si l'étudiant·e a accepté les aides personnalisées
    if (preferences.value.aidesPersonnalisees) list.push(...preferences.value.situation)
    return list.filter((badge): badge is string => Boolean(badge))
})

const stats = computed(() => [
    { value: favoris.value?.total ?? '–', label: 'Favoris', to: '/favoris' },
    { value: parrainages.value?.length ?? '–', label: 'Parrainages', to: '/parrainage' },
    { value: preferences.value.besoins.length, label: 'Besoins', to: '/profil/besoins' },
])

const accessibiliteDescription = computed(() => {
    const p = preferences.value
    const actives = [
        p.tailleTexte !== 100 && `texte ${p.tailleTexte} %`,
        p.lectureFacilitee && 'lecture facilitée',
        p.contrasteRenforce && 'contraste',
        p.lectureVoixHaute && 'voix haute',
        p.reduireAnimations && 'animations réduites',
        p.police !== 'lexend' && (p.police === 'systeme' ? 'police système' : 'OpenDyslexic'),
    ].filter(Boolean)
    return actives.length ? actives.join(' · ') : 'Taille du texte, contraste, lecture'
})

const besoinsDescription = computed(() => {
    const count = preferences.value.besoins.length
    return count ? `${count} sélectionné${count > 1 ? 's' : ''} · Refaire le questionnaire` : 'Refaire le questionnaire'
})

const logoutError = ref('')
const loggingOut = ref(false)

async function onLogout() {
    logoutError.value = ''
    loggingOut.value = true
    try {
        await logout()
        await navigateTo('/auth/bienvenue', { replace: true })
    }
    catch (err) {
        logoutError.value = parseApiError(err).message
    }
    finally {
        loggingOut.value = false
    }
}
</script>

<template>
    <template v-if="user">
        <ProfilHero
            title="Mon espace"
            :initials="initiales(user)"
            :name="`${user.prenom} ${user.nom}`"
            :email="user.mail"
            :badges="badges"
            settings-to="/profil/informations"
        />

        <div class="flex flex-col gap-[18px] pt-1">
            <LayoutBaseStatCard :items="stats" />

            <LayoutBaseMenuGroup title="Mon compte">
                <LayoutBaseMenuItem to="/profil/informations" icon="/icons/menu/profil.svg" label="Mes informations" description="Année, spécialité, site, situation" />
                <LayoutBaseMenuItem to="/profil/besoins" icon="/icons/menu/etoile.svg" label="Mes besoins" :description="besoinsDescription" />
                <LayoutBaseMenuItem to="/favoris" icon="/icons/menu/telecharger.svg" label="Mes favoris" description="Fiches et contacts enregistrés" />
                <LayoutBaseMenuItem to="/checklists" icon="/icons/menu/valider.svg" tone="mint" label="Mes check-lists" description="Rentrée, logement, stage…" />
                <LayoutBaseMenuItem to="/parrainage" icon="/icons/menu/mail.svg" label="Parrainage MMI" description="Trouver un parrain ou en devenir un" />
            </LayoutBaseMenuGroup>

            <LayoutBaseMenuGroup title="Préférences">
                <LayoutBaseMenuItem to="/notifications" icon="/icons/menu/cloche.svg" tone="yellow" label="Notifications" :description="preferences.notifications ? 'Activées' : 'Désactivées'" />
                <LayoutBaseMenuItem to="/profil/accessibilite" icon="/icons/menu/livret.svg" tone="mint" label="Accessibilité & lecture" :description="accessibiliteDescription" />
                <LayoutBaseMenuItem to="/profil/donnees" icon="/icons/menu/bouclier.svg" tone="mint" label="Mes données & confidentialité" description="Tes choix RGPD, export, effacement" />
            </LayoutBaseMenuGroup>

            <LayoutBaseMenuGroup v-if="user.isAdmin" title="Administration">
                <LayoutBaseMenuItem to="/admin" icon="/icons/menu/reglages.svg" label="Back-office" description="Comptes, contacts, fiches, aides et demandes" />
            </LayoutBaseMenuGroup>

            <LayoutBaseMenuGroup title="Aide">
                <LayoutBaseMenuItem to="/faq" icon="/icons/menu/question.svg" label="Aide & FAQ" />
                <LayoutBaseMenuItem to="/faq/poser-une-question" icon="/icons/menu/signaler.svg" tone="corail" label="Poser une question à l’équipe" />
            </LayoutBaseMenuGroup>

            <FormAlert v-if="logoutError">{{ logoutError }}</FormAlert>

            <button
                type="button"
                class="body mx-auto flex cursor-pointer items-center gap-2 font-semibold text-corail-strong hover:underline disabled:opacity-60"
                :disabled="loggingOut"
                :aria-busy="loggingOut || undefined"
                @click="onLogout"
            >
                {{ loggingOut ? 'Déconnexion…' : 'Se déconnecter' }}
            </button>

            <p class="text-center text-xs font-semibold text-gris-600">HelpMMI · v1.0 · Projet BUT MMI</p>
        </div>
    </template>
</template>
