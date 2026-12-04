<script setup lang="ts">
import type { User, UserAdminPatch } from '~/types/types'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Comptes · Back-office HelpMMI' })

const { comptes } = useAdmin()

// Recherche (avec délai) et filtre par année
const recherche = ref('')
const q = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
watch(recherche, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => { q.value = value.trim(); page.value = 1 }, 300)
})
const annee = ref<number | null>(null)
const page = ref(1)
watch(annee, () => { page.value = 1 })

const { data, status, refresh } = await useAsyncData(
    'admin-comptes',
    () => comptes.list({ page: page.value, pageSize: 20, q: q.value || undefined, anneeEtude: annee.value ?? undefined }),
    { watch: [q, annee, page] },
)

const filtres = [
    { value: null, label: 'Tous' },
    ...ANNEES.map(a => ({ value: a.value as number | null, label: a.label })),
]

// Fiche sélectionnée
const selected = ref<User | null>(null)
const form = reactive({ prenom: '', nom: '', mail: '', anneeEtude: 1 as number, specialite: null as string | null })
const errors = reactive<Partial<Record<keyof typeof form, string>>>({})
const message = ref<{ type: 'success' | 'error', text: string } | null>(null)
const saving = ref(false)

function select(user: User) {
    selected.value = user
    Object.assign(form, {
        prenom: user.prenom,
        nom: user.nom,
        mail: user.mail,
        anneeEtude: user.anneeEtude,
        specialite: user.specialite,
    })
    for (const key of Object.keys(errors) as (keyof typeof form)[]) delete errors[key]
    message.value = null
}

// Spécialités proposées : la liste officielle + la valeur actuelle si elle est différente
const specialiteOptions = computed(() => {
    const options = SPECIALITES.map(s => ({ value: s.value as string | null, label: s.value }))
    if (form.specialite && !options.some(o => o.value === form.specialite)) {
        options.unshift({ value: form.specialite, label: form.specialite })
    }
    return options
})

/** N'envoie que les champs réellement modifiés. */
function changes(): UserAdminPatch {
    const u = selected.value!
    const body: UserAdminPatch = {}
    if (form.prenom.trim() !== u.prenom) body.prenom = form.prenom.trim()
    if (form.nom.trim() !== u.nom) body.nom = form.nom.trim()
    if (form.mail.trim().toLowerCase() !== u.mail) body.mail = form.mail.trim().toLowerCase()
    if (form.anneeEtude !== u.anneeEtude) body.anneeEtude = form.anneeEtude as UserAdminPatch['anneeEtude']
    if (form.specialite !== u.specialite) body.specialite = form.specialite
    return body
}

async function save() {
    if (!selected.value) return
    message.value = null
    errors.prenom = validateRequired(form.prenom, 'Le prénom est obligatoire.')
    errors.nom = validateRequired(form.nom, 'Le nom est obligatoire.')
    errors.mail = validateEmail(form.mail)
    if (errors.prenom || errors.nom || errors.mail) return

    const body = changes()
    if (!Object.keys(body).length) {
        message.value = { type: 'success', text: 'Aucune modification à enregistrer.' }
        return
    }
    saving.value = true
    try {
        selected.value = await comptes.update(selected.value.id, body)
        message.value = { type: 'success', text: 'Compte mis à jour.' }
        await refresh()
    }
    catch (err) {
        const { message: text, fields } = parseApiError(err, {
            404: 'Ce compte n’existe plus ou n’appartient pas à votre IUT.',
            409: 'Cette adresse e-mail est déjà utilisée par un autre compte.',
        })
        for (const key of ['prenom', 'nom', 'mail', 'anneeEtude', 'specialite'] as const) {
            errors[key] = firstFieldError(fields, key)
        }
        message.value = { type: 'error', text }
    }
    finally {
        saving.value = false
    }
}

async function remove() {
    const u = selected.value
    if (!u) return
    const ok = window.confirm(`Supprimer définitivement le compte de ${u.prenom} ${u.nom} ?\n\nSes favoris et parrainages seront supprimés, et sa session fermée. Cette action est irréversible.`)
    if (!ok) return
    saving.value = true
    try {
        await comptes.remove(u.id)
        selected.value = null
        message.value = null
        await refresh()
    }
    catch (err) {
        message.value = { type: 'error', text: parseApiError(err, { 404: 'Ce compte n’existe plus.' }).message }
    }
    finally {
        saving.value = false
    }
}
</script>

<template>
    <AdminPageHeader title="Comptes" subtitle="Les comptes étudiants rattachés à votre IUT. Les mots de passe ne sont jamais visibles." />

    <div class="flex flex-wrap items-center gap-4">
        <div class="w-full max-w-[320px]">
            <AdminInput v-model="recherche" label="Rechercher" type="search" placeholder="Nom, prénom ou e-mail" />
        </div>
        <AdminFilters v-model="annee" :options="filtres" label="Filtrer par année" class="mt-5" />
    </div>

    <div class="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <AdminPanel :count="data ? `${data.total} compte${data.total > 1 ? 's' : ''}` : undefined" title="Étudiants">
            <p v-if="status === 'pending' && !data" class="body text-gris-600">Chargement…</p>
            <FormAlert v-else-if="status === 'error'">Impossible de charger les comptes.</FormAlert>
            <template v-else-if="data?.items.length">
                <table class="w-full text-left">
                    <thead>
                        <tr class="text-[0.6875rem] font-semibold uppercase text-gris-600">
                            <th scope="col" class="px-3 pb-2">Étudiant</th>
                            <th scope="col" class="px-3 pb-2">Année</th>
                            <th scope="col" class="hidden px-3 pb-2 lg:table-cell">Spécialité</th>
                            <th scope="col" class="hidden px-3 pb-2 md:table-cell">Inscrit le</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="compte in data.items"
                            :key="compte.id"
                            class="cursor-pointer rounded-m hover:bg-background"
                            :class="{ 'bg-violet-50 hover:bg-violet-50': selected?.id === compte.id }"
                            @click="select(compte)"
                        >
                            <td class="rounded-l-m px-3 py-3">
                                <button type="button" class="flex cursor-pointer flex-col text-left" :aria-pressed="selected?.id === compte.id" @click.stop="select(compte)">
                                    <span class="text-[0.938rem] font-semibold text-prune">{{ compte.prenom }} {{ compte.nom }}</span>
                                    <span class="body break-all text-gris-600">{{ compte.mail }}</span>
                                </button>
                            </td>
                            <td class="px-3 py-3"><AdminBadge tone="violet">{{ anneeLabel(compte.anneeEtude) ?? '—' }}</AdminBadge></td>
                            <td class="body hidden px-3 py-3 text-prune lg:table-cell">{{ compte.specialite ?? '—' }}</td>
                            <td class="body hidden rounded-r-m px-3 py-3 text-gris-600 md:table-cell">{{ dateCourte(compte.dateCreation) }}</td>
                        </tr>
                    </tbody>
                </table>
                <nav v-if="data.totalPages > 1" class="flex items-center justify-between" aria-label="Pagination">
                    <button type="button" class="body cursor-pointer font-semibold text-violet disabled:text-gris-300" :disabled="page <= 1" @click="page--">← Précédent</button>
                    <span class="body text-gris-600">Page {{ data.page }} sur {{ data.totalPages }}</span>
                    <button type="button" class="body cursor-pointer font-semibold text-violet disabled:text-gris-300" :disabled="page >= data.totalPages" @click="page++">Suivant →</button>
                </nav>
            </template>
            <LayoutBaseEmptyState
                v-else
                icon="/icons/nav/profil.svg"
                :title="q || annee ? 'Aucun compte ne correspond' : 'Aucun étudiant inscrit'"
                :text="q || annee ? 'Essayez une autre recherche ou un autre filtre.' : 'Les étudiants de votre IUT apparaîtront ici après leur inscription.'"
            />
        </AdminPanel>

        <AdminPanel :title="selected ? 'Modifier le compte' : 'Fiche du compte'" class="xl:sticky xl:top-8">
            <template v-if="selected">
                <form class="flex flex-col gap-4" novalidate @submit.prevent="save">
                    <div class="flex gap-3">
                        <AdminInput v-model="form.prenom" label="Prénom" required :error="errors.prenom" />
                        <AdminInput v-model="form.nom" label="Nom" required :error="errors.nom" />
                    </div>
                    <AdminInput v-model="form.mail" label="Adresse e-mail" type="email" required :error="errors.mail" />
                    <AdminSelect v-model="form.anneeEtude" label="Année d’étude" :options="ANNEES.map(a => ({ value: a.value as number, label: a.label }))" :error="errors.anneeEtude" />
                    <AdminSelect v-model="form.specialite" label="Spécialité" placeholder="Non renseignée" :options="specialiteOptions" :error="errors.specialite" />
                    <p class="body text-gris-600">Inscrit le {{ dateCourte(selected.dateCreation) }}. Le mot de passe et les droits administrateur ne sont pas modifiables ici.</p>
                    <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
                    <LayoutBaseButton type="submit" arrow :loading="saving">Enregistrer</LayoutBaseButton>
                </form>
                <button
                    type="button"
                    class="body cursor-pointer self-center font-semibold text-corail-strong hover:underline disabled:opacity-60"
                    :disabled="saving"
                    @click="remove"
                >
                    Supprimer ce compte
                </button>
            </template>
            <LayoutBaseEmptyState v-else icon="/icons/nav/profil.svg" title="Aucun compte sélectionné" text="Choisissez un étudiant dans la liste pour voir et modifier sa fiche." />
        </AdminPanel>
    </div>
</template>
