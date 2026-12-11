<script setup lang="ts">
import type { Iut } from '~/types/types'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Tableau de bord · Back-office HelpMMI' })

const api = useApi()
const { user } = useAuth()
const { comptes } = useAdmin()

const [{ data: pending }, { data: etudiants }, { data: iut }] = await Promise.all([
    useAdminPending(),
    useAsyncData('admin-dashboard-etudiants', () => comptes.list({ pageSize: 1 })),
    useAsyncData('admin-iut', () => user.value?.idIut ? api<Iut>(`/api/iuts/${user.value.idIut}`) : Promise.resolve(null)),
])

// « À traiter en priorité » : signalements d'abord, puis questions les plus anciennes sans réponse.
const priorites = computed(() => [
    ...pending.value.signalements.map(s => ({
        key: `s-${s.id}`, type: 'Signalement' as const, titre: s.text, detail: `Sur le contenu n° ${s.idContenuTextuel}`,
        quand: null as string | null, to: `/admin/demandes?type=signalements&id=${s.id}`,
    })),
    ...[...pending.value.questions]
        .sort((a, b) => a.dateCreation.localeCompare(b.dateCreation))
        .map(q => ({
            key: `q-${q.id}`, type: 'Question' as const, titre: `« ${q.text} »`, detail: 'Posée depuis la FAQ',
            quand: q.dateCreation, to: `/admin/demandes?type=questions&id=${q.id}`,
        })),
].slice(0, 6))

const anciennes = computed(() =>
    pending.value.questions.filter(q => Date.now() - new Date(q.dateCreation).getTime() > 48 * 3600_000).length,
)
</script>

<template>
    <AdminPageHeader
        title="Tableau de bord"
        :subtitle="`Bonjour ${user?.prenom ?? ''} ! Voici ce qui attend l’espace ${iut?.nom ?? ''} aujourd’hui.`"
    />

    <div class="grid gap-5 md:grid-cols-3">
        <AdminStatCard
            label="Questions en attente"
            :value="pending.questions.length"
            :hint="anciennes ? `Dont ${anciennes} depuis plus de 48 h` : 'Sans réponse pour l’instant'"
            icon="/icons/menu/question.svg"
            to="/admin/demandes?type=questions"
        />
        <AdminStatCard
            label="Signalements à traiter"
            :value="pending.signalements.length"
            hint="Infos fausses sur des fiches"
            icon="/icons/menu/signaler.svg"
            to="/admin/demandes?type=signalements"
        />
        <AdminStatCard
            label="Étudiants inscrits"
            :value="etudiants?.total ?? '–'"
            :hint="iut?.nom ?? undefined"
            icon="/icons/nav/profil.svg"
            to="/admin/comptes"
        />
    </div>

    <AdminPanel title="À traiter en priorité">
        <ul v-if="priorites.length" class="flex flex-col gap-3">
            <li v-for="item in priorites" :key="item.key">
                <NuxtLink
                    :to="item.to"
                    class="flex items-center gap-4 rounded-m bg-background px-4 py-3 no-underline hover:bg-violet-50 hover:no-underline focus-visible:outline-2 focus-visible:outline-violet"
                >
                    <AdminBadge :tone="item.type === 'Signalement' ? 'corail' : 'violet'">{{ item.type }}</AdminBadge>
                    <span class="flex min-w-0 flex-1 flex-col">
                        <span class="truncate text-[0.938rem] font-semibold text-prune">{{ item.titre }}</span>
                        <span class="body text-gris-600">{{ item.detail }}</span>
                    </span>
                    <span v-if="item.quand" class="body shrink-0 text-gris-600">{{ tempsRelatif(item.quand) }}</span>
                    <img src="/icons/menu/chevron.svg" alt="" class="size-[18px] shrink-0">
                </NuxtLink>
            </li>
        </ul>
        <LayoutBaseEmptyState v-else icon="/icons/menu/valider.svg" title="Rien à traiter" text="Toutes les questions et tous les signalements ont été traités." />
        <NuxtLink to="/admin/demandes" class="self-start no-underline hover:underline">Voir toutes les demandes →</NuxtLink>
    </AdminPanel>
</template>
