<script setup lang="ts">
import type { FaqComment, Report } from '~/types/types'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Demandes reçues · Back-office HelpMMI' })

const route = useRoute()
const { signalements, questions, contenus } = useAdmin()

const [{ data: reports, refresh: refreshReports }, { data: comments, refresh: refreshComments }] = await Promise.all([
    useAsyncData('admin-signalements', () => signalements.list()),
    useAsyncData('admin-questions', () => questions.list()),
])

type Onglet = 'tout' | 'questions' | 'signalements' | 'traitees'
type Demande =
    | { key: string, type: 'signalement', traitee: boolean, titre: string, item: Report }
    | { key: string, type: 'question', traitee: boolean, titre: string, item: FaqComment }

const demandes = computed<Demande[]>(() => [
    ...(reports.value?.items ?? []).map(r => ({ key: `signalements-${r.id}`, type: 'signalement' as const, traitee: r.statut, titre: r.text, item: r })),
    ...(comments.value?.items ?? []).map(c => ({ key: `questions-${c.id}`, type: 'question' as const, traitee: c.repliesCount > 0, titre: c.text, item: c })),
])

const onglet = ref<Onglet>(['questions', 'signalements'].includes(String(route.query.type)) ? route.query.type as Onglet : 'tout')
const enCours = computed(() => demandes.value.filter(d => !d.traitee))
const onglets = computed(() => [
    { value: 'tout' as Onglet, label: 'À traiter', count: enCours.value.length },
    { value: 'questions' as Onglet, label: 'Questions', count: enCours.value.filter(d => d.type === 'question').length },
    { value: 'signalements' as Onglet, label: 'Signalements', count: enCours.value.filter(d => d.type === 'signalement').length },
    { value: 'traitees' as Onglet, label: 'Traitées', count: demandes.value.length - enCours.value.length },
])
const visibles = computed(() => {
    if (onglet.value === 'traitees') return demandes.value.filter(d => d.traitee)
    if (onglet.value === 'questions') return enCours.value.filter(d => d.type === 'question')
    if (onglet.value === 'signalements') return enCours.value.filter(d => d.type === 'signalement')
    return enCours.value
})

// Demande sélectionnée (pré-sélection possible depuis le tableau de bord : ?type=…&id=…)
const selectedKey = ref<string | null>(route.query.id ? `${route.query.type}-${route.query.id}` : null)
const selected = computed(() => demandes.value.find(d => d.key === selectedKey.value) ?? null)

// Contexte : le contenu signalé, ou les réponses déjà publiées à la question
const { data: contexte } = await useAsyncData(
    'admin-demande-contexte',
    async () => {
        const d = selected.value
        if (!d) return null
        if (d.type === 'signalement') return { contenu: await contenus.get(d.item.idContenuTextuel).catch(() => null), reponses: [] as FaqComment[] }
        return { contenu: null, reponses: d.item.repliesCount ? (await questions.reponses(d.item.id)).items : [] }
    },
    { watch: [selectedKey] },
)

const reponse = ref('')
const busy = ref(false)
const message = ref<{ type: 'success' | 'error', text: string } | null>(null)
watch(selectedKey, () => { reponse.value = ''; message.value = null })

async function refreshAll() {
    await Promise.all([refreshReports(), refreshComments(), refreshNuxtData(['admin-pending', 'admin-demande-contexte'])])
}

async function act(action: () => Promise<unknown>, success: string) {
    message.value = null
    busy.value = true
    try {
        await action()
        await refreshAll()
        message.value = { type: 'success', text: success }
    }
    catch (err) {
        message.value = { type: 'error', text: parseApiError(err, { 404: 'Cette demande n’existe plus.' }).message }
    }
    finally {
        busy.value = false
    }
}

function setStatut(report: Report, statut: boolean) {
    return act(() => signalements.setStatut(report.id, statut), statut ? 'Signalement marqué comme traité.' : 'Signalement rouvert.')
}
async function repondre(question: FaqComment) {
    const text = reponse.value.trim()
    if (!text) {
        message.value = { type: 'error', text: 'Écrivez une réponse avant de l’envoyer.' }
        return
    }
    await act(() => questions.repondre(question.id, text), 'Réponse publiée dans la FAQ.')
    if (message.value?.type === 'success') reponse.value = ''
}
async function supprimerQuestion(question: FaqComment) {
    if (!window.confirm('Supprimer cette question et toutes ses réponses de la FAQ ?')) return
    await act(() => questions.remove(question.id), 'Question supprimée.')
    selectedKey.value = null
}
const titreContenu = (text: string) => text.trim().split('\n')[0]
</script>

<template>
    <AdminPageHeader title="Demandes reçues" subtitle="Les questions posées dans la FAQ et les erreurs signalées depuis l’appli." />

    <AdminFilters v-model="onglet" :options="onglets" label="Type de demande" />

    <div class="grid items-start gap-5 xl:grid-cols-[400px_minmax(0,1fr)]">
        <AdminPanel>
            <ul v-if="visibles.length" class="flex flex-col gap-1">
                <li v-for="demande in visibles" :key="demande.key">
                    <button
                        type="button"
                        class="flex w-full cursor-pointer flex-col gap-1 rounded-m px-3 py-3 text-left hover:bg-background"
                        :class="{ 'bg-violet-50 hover:bg-violet-50': selectedKey === demande.key }"
                        :aria-pressed="selectedKey === demande.key"
                        @click="selectedKey = demande.key"
                    >
                        <span class="flex items-center gap-2">
                            <AdminBadge :tone="demande.type === 'signalement' ? 'corail' : 'violet'">{{ demande.type === 'signalement' ? 'Signalement' : 'Question' }}</AdminBadge>
                            <span class="body flex-1 text-gris-600">
                                {{ demande.type === 'signalement' ? `Contenu n° ${(demande.item as Report).idContenuTextuel}` : 'depuis la FAQ' }}
                            </span>
                            <span v-if="demande.type === 'question'" class="body shrink-0 text-gris-600">{{ tempsRelatif((demande.item as FaqComment).dateCreation) }}</span>
                        </span>
                        <span class="line-clamp-2 text-[0.938rem] font-semibold text-prune">{{ demande.titre }}</span>
                    </button>
                </li>
            </ul>
            <LayoutBaseEmptyState v-else icon="/icons/menu/valider.svg" :title="onglet === 'traitees' ? 'Aucune demande traitée' : 'Rien à traiter'" text="Les nouvelles demandes apparaîtront ici." />
        </AdminPanel>

        <AdminPanel class="xl:sticky xl:top-8">
            <template v-if="selected">
                <div class="flex flex-wrap items-center gap-2">
                    <AdminBadge :tone="selected.type === 'signalement' ? 'corail' : 'violet'">{{ selected.type === 'signalement' ? 'Signalement' : 'Question' }}</AdminBadge>
                    <AdminBadge v-if="selected.traitee" tone="mint">Traitée</AdminBadge>
                    <span class="body text-gris-600">
                        <template v-if="selected.type === 'question'">Reçue {{ tempsRelatif((selected.item as FaqComment).dateCreation) }} · auteur anonyme</template>
                        <template v-else>Envoyé de façon anonyme</template>
                    </span>
                </div>
                <p class="rounded-m bg-background px-4 py-3 text-prune">« {{ selected.titre }} »</p>

                <!-- Signalement : contenu concerné et statut -->
                <template v-if="selected.type === 'signalement'">
                    <div class="flex items-center gap-3 rounded-m border border-gris-300 p-4">
                        <span class="size-5 shrink-0 bg-violet" :style="{ maskImage: 'url(/icons/nav/livret.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                        <span class="flex min-w-0 flex-1 flex-col">
                            <span class="text-[0.938rem] font-semibold text-prune">{{ contexte?.contenu ? titreContenu(contexte.contenu.text) : `Contenu n° ${(selected.item as Report).idContenuTextuel}` }}</span>
                            <span class="body text-gris-600">{{ contexte?.contenu ? (contexte.contenu.isDraft ? 'Brouillon' : 'Publié dans l’appli') : 'Contenu introuvable ou supprimé' }}</span>
                        </span>
                        <LayoutBaseButton v-if="contexte?.contenu" to="/admin/fiches" variant="secondary" class="!h-10 !w-auto">Ouvrir les fiches</LayoutBaseButton>
                    </div>
                    <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
                    <LayoutBaseButton
                        :variant="selected.traitee ? 'secondary' : 'primary'"
                        arrow
                        :loading="busy"
                        @click="setStatut(selected.item as Report, !selected.traitee)"
                    >
                        {{ selected.traitee ? 'Rouvrir le signalement' : 'Marquer traité' }}
                    </LayoutBaseButton>
                </template>

                <!-- Question : réponses publiées et nouvelle réponse -->
                <template v-else>
                    <div v-if="contexte?.reponses.length" class="flex flex-col gap-2">
                        <h3 class="text-xs font-semibold uppercase text-gris-600">Réponses publiées</h3>
                        <p v-for="r in contexte.reponses" :key="r.id" class="body rounded-m bg-mint-weak px-4 py-3 text-prune">
                            {{ r.text }} <span class="text-gris-600">· {{ tempsRelatif(r.dateCreation) }}</span>
                        </p>
                    </div>
                    <AdminInput v-model="reponse" label="Votre réponse" textarea :rows="4" placeholder="Elle sera publiée dans la FAQ, sous la question." />
                    <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
                    <div class="flex flex-wrap items-center gap-3">
                        <button type="button" class="body cursor-pointer font-semibold text-corail-strong hover:underline" :disabled="busy" @click="supprimerQuestion(selected.item as FaqComment)">Supprimer la question</button>
                        <LayoutBaseButton arrow :loading="busy" class="ml-auto !w-auto" @click="repondre(selected.item as FaqComment)">Envoyer la réponse</LayoutBaseButton>
                    </div>
                </template>
            </template>
            <LayoutBaseEmptyState v-else icon="/icons/menu/question.svg" title="Aucune demande sélectionnée" text="Choisissez une question ou un signalement dans la liste." />
        </AdminPanel>
    </div>
</template>
