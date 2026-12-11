<script setup lang="ts">
useSeoMeta({ title: 'Parrainage MMI · HelpMMI' })

const { user } = useAuth()
const { parrains, fetchMesParrainages, accepter } = useParrainage()

const { data: mesParrainages, status, refresh } = await useAsyncData('mes-parrainages', fetchMesParrainages)

const etapes = [
    { title: 'Choisis la matière où tu bloques', text: 'Dev, design, com, motion, audiovisuel…' },
    { title: 'Envoie ta demande', text: 'Ton parrain a 48 h pour l’accepter, sinon la demande est supprimée.' },
    { title: 'Travaillez ensemble', text: 'Une séance au labo MMI, en visio ou sur Discord.' },
]

// Filtre par matière (une seule à la fois, « Toutes » par défaut)
const filtre = ref<string | null>(null)
const parrainsFiltres = computed(() =>
    filtre.value ? parrains.value.filter(p => p.matieres.includes(filtre.value!)) : parrains.value,
)
const disponibles = computed(() => parrains.value.filter(p => p.disponible).length)

const accepting = ref<number | null>(null)
const errorMessage = ref('')
async function onAccept(id: number) {
    errorMessage.value = ''
    accepting.value = id
    try {
        await accepter(id)
        await refresh()
    }
    catch (err) {
        errorMessage.value = parseApiError(err, { 403: 'Seul le parrain concerné peut accepter cette demande.' }).message
    }
    finally {
        accepting.value = null
    }
}
</script>

<template>
    <LayoutHeader title="Parrainage MMI" back-to="/profil" />

    <LayoutBaseIntroCard
        variant="violet"
        eyebrow="Nouveau sur le campus ?"
        title="Un·e étudiant·e de 2e ou 3e année pour t’aider en cours"
        image="/images/groupe-entraide.png"
    >
        <span v-if="disponibles" class="flex w-fit items-center gap-[6px] rounded-full bg-white/20 px-[10px] py-[5px] text-xs font-semibold text-white">
            <span class="size-2 rounded-full bg-mint-weak" aria-hidden="true" />
            {{ disponibles }} parrains et marraines dispo
        </span>
    </LayoutBaseIntroCard>

    <h2 class="text-prune">Comment ça marche ?</h2>
    <LayoutBaseStepsList :items="etapes" />

    <!-- Demandes réelles de l'utilisateur (GET /api/me/parrainages) -->
    <section v-if="user" class="flex flex-col gap-3" aria-labelledby="mes-parrainages">
        <h2 id="mes-parrainages" class="text-prune">Mes parrainages</h2>
        <FormAlert v-if="errorMessage">{{ errorMessage }}</FormAlert>
        <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
        <FormAlert v-else-if="status === 'error'">Impossible de charger tes parrainages. Réessaie plus tard.</FormAlert>
        <ul v-else-if="mesParrainages?.length" class="flex flex-col rounded-l bg-white px-[14px] py-1 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <ParrainageRequestItem
                v-for="parrainage in mesParrainages"
                :key="parrainage.id"
                :parrainage="parrainage"
                :user-id="user.id"
                :accepting="accepting === parrainage.id"
                @accept="onAccept"
            />
        </ul>
        <LayoutBaseEmptyState
            v-else
            icon="/icons/menu/mail.svg"
            title="Aucun parrainage en cours"
            :text="peutEtreParrain(user.anneeEtude) ? 'Les demandes des BUT 1 apparaîtront ici.' : 'Tes demandes et leur réponse apparaîtront ici.'"
        />
    </section>

    <!-- Annuaire des parrains : en attente d'une route API -->
    <section class="flex flex-col gap-3" aria-labelledby="trouver-parrain">
        <div class="flex flex-col gap-[2px]">
            <h2 id="trouver-parrain" class="text-prune">Trouve ton parrain par matière</h2>
            <p class="body text-gris-600">Selon tes cours du semestre</p>
        </div>
        <div class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]" role="radiogroup" aria-label="Filtrer par matière">
            <button
                v-for="matiere in [null, ...MATIERES_PARRAINAGE]"
                :key="matiere ?? 'toutes'"
                type="button"
                role="radio"
                :aria-checked="filtre === matiere"
                class="body inline-flex shrink-0 cursor-pointer items-center gap-[6px] rounded-full border px-[14px] py-[9px] font-semibold"
                :class="filtre === matiere ? 'border-violet bg-violet text-white' : 'border-gris-300 bg-white text-prune hover:border-violet-400'"
                @click="filtre = matiere"
            >
                <img v-if="filtre === matiere" src="/icons/valider-blanc.svg" alt="" class="size-[14px]">
                {{ matiere ?? 'Toutes' }}
            </button>
        </div>

        <template v-if="parrainsFiltres.length">
            <ParrainageCard v-for="parrain in parrainsFiltres" :key="parrain.id" :parrain="parrain" />
        </template>
        <LayoutBaseEmptyState
            v-else
            icon="/icons/menu/etoile.svg"
            title="Aucun parrain à afficher pour le moment"
            text="La liste des parrains et marraines n’est pas encore disponible dans l’app."
        />
    </section>

    <NuxtLink
        v-if="user && peutEtreParrain(user.anneeEtude)"
        to="/parrainage/devenir-parrain"
        class="flex items-center gap-3 rounded-l bg-yellow-weak p-4 no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
    >
        <span class="flex size-10 shrink-0 items-center justify-center rounded-m bg-white">
            <img src="/icons/menu/etoile.svg" alt="" class="size-5">
        </span>
        <span class="flex flex-1 flex-col gap-[2px]">
            <span class="text-xs font-semibold text-yellow-strong">En BUT 2 ou 3 ?</span>
            <span class="text-base font-semibold leading-[1.375rem] text-prune">Deviens parrain ou marraine</span>
        </span>
        <img src="/icons/menu/chevron.svg" alt="" class="size-5">
    </NuxtLink>

    <div class="flex gap-[10px] rounded-m bg-mint-weak p-[14px]">
        <img src="/icons/menu/valider.svg" alt="" class="size-[18px] shrink-0">
        <p class="body text-prune">
            Parrainage encadré par le département MMI.
            <NuxtLink to="/parrainage/charte" class="no-underline hover:underline">Lire la charte</NuxtLink>
        </p>
    </div>
</template>
