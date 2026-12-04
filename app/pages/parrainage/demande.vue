<script setup lang="ts">
useSeoMeta({ title: 'Ma demande · HelpMMI' })

const route = useRoute()
const { user } = useAuth()
const { parrains, demander } = useParrainage()

// Parrain choisi : ?parrain=<idUser>
const idParrain = computed(() => {
    const id = Number(route.query.parrain)
    return Number.isInteger(id) && id > 0 ? id : null
})
const parrain = computed(() => parrains.value.find(p => p.id === idParrain.value) ?? null)
const nomParrain = computed(() => parrain.value ? `${parrain.value.prenom} ${parrain.value.nom}` : `Parrain n° ${idParrain.value}`)

const autorise = computed(() => user.value ? peutDemanderParrain(user.value.anneeEtude) : false)

const loading = ref(false)
const errorMessage = ref('')

async function onSubmit() {
    if (!idParrain.value) return
    errorMessage.value = ''
    loading.value = true
    try {
        await demander(idParrain.value)
        await navigateTo({ path: '/parrainage/demande-envoyee', query: parrain.value ? { prenom: parrain.value.prenom } : {} }, { replace: true })
    }
    catch (err) {
        errorMessage.value = parseApiError(err, {
            404: 'Ce parrain est introuvable.',
            409: 'Tu as déjà envoyé une demande à ce parrain.',
            422: 'Ce parrain ne peut pas recevoir de demande (il doit être en BUT 2 ou 3).',
        }).message
    }
    finally {
        loading.value = false
    }
}
</script>

<template>
    <LayoutHeader title="Ma demande" back-to="/parrainage" />

    <LayoutBaseEmptyState
        v-if="!idParrain"
        icon="/icons/menu/etoile.svg"
        title="Aucun parrain choisi"
        text="Choisis d’abord un parrain ou une marraine dans la liste."
    >
        <NuxtLink to="/parrainage" class="no-underline hover:underline">Voir le parrainage</NuxtLink>
    </LayoutBaseEmptyState>

    <LayoutBaseEmptyState
        v-else-if="!autorise"
        icon="/icons/menu/profil.svg"
        title="Réservé aux BUT 1"
        text="Seul·es les étudiant·es de première année peuvent demander un parrain."
    />

    <form v-else class="flex flex-col gap-[18px]" novalidate @submit.prevent="onSubmit">
        <div class="flex items-center gap-3 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <span class="flex size-[44px] shrink-0 items-center justify-center rounded-m bg-mint-weak font-semibold text-mint-strong" aria-hidden="true">
                {{ parrain ? initiales(parrain) : '?' }}
            </span>
            <div class="flex flex-col gap-[2px]">
                <h1 class="text-base font-semibold leading-[1.375rem] text-prune">Demande à {{ nomParrain }}</h1>
                <p class="body text-gris-600">Réponse sous 48 h, sinon la demande est supprimée</p>
            </div>
        </div>

        <LayoutBaseCheckList :items="['Ton parrain reçoit ta demande dans son espace', 'Tu vois sa réponse dans « Mes parrainages »', 'Vous convenez ensemble de votre première séance']" />

        <FormAlert v-if="errorMessage">{{ errorMessage }}</FormAlert>

        <LayoutBaseButton type="submit" arrow :loading="loading">Envoyer ma demande</LayoutBaseButton>
        <NuxtLink to="/parrainage/charte" class="mx-auto no-underline hover:underline">Lire la charte du parrainage</NuxtLink>
    </form>
</template>
