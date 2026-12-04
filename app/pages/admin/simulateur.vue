<script setup lang="ts">
import type { Aide, AideCreate } from '~/types/types'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Simulateur · Back-office HelpMMI' })

const { aides, categories, contacts } = useAdmin()

const [{ data, status, refresh }, { data: cats, refresh: refreshCats }, { data: contactList }] = await Promise.all([
    useAsyncData('admin-aides', () => aides.list()),
    useAsyncData('admin-categories-aides', () => categories.list('aides'), { default: () => [] }),
    useAsyncData('admin-contacts', () => contacts.list(), { default: () => [] }),
])

const filtre = ref<number | null>(null)
const filtres = computed(() => [
    { value: null, label: 'Toutes', count: data.value?.items.length ?? 0 },
    ...cats.value.map(c => ({ value: c.id as number | null, label: c.label, count: data.value?.items.filter(a => a.idCategorie === c.id).length ?? 0 })),
])
const visibles = computed(() => (data.value?.items ?? []).filter(a => filtre.value === null || a.idCategorie === filtre.value))
const categorieLabel = (id: number) => cats.value.find(c => c.id === id)?.label ?? '—'

// Formulaire de l'aide
const selectedId = ref<number | null>(null)
const creating = ref(false)
const selected = computed<Aide | null>(() => data.value?.items.find(a => a.id === selectedId.value) ?? null)
const vide = () => ({ nom: '', organisme: '', pourQui: '', delai: '', montant: '', aSavoir: '', lienAide: '', idCategorie: null as number | null, idContact: null as number | null })
const form = reactive(vide())
type Field = keyof typeof form
const errors = reactive<Partial<Record<Field, string>>>({})
const message = ref<{ type: 'success' | 'error', text: string } | null>(null)
const saving = ref(false)

function clear() {
    for (const key of Object.keys(errors) as Field[]) delete errors[key]
    message.value = null
}
function edit(aide: Aide) {
    clear()
    creating.value = false
    selectedId.value = aide.id
    Object.assign(form, { ...aide, aSavoir: aide.aSavoir ?? '', lienAide: aide.lienAide ?? '' })
}
function nouveau() {
    clear()
    creating.value = true
    selectedId.value = null
    Object.assign(form, vide(), { idCategorie: filtre.value ?? cats.value[0]?.id ?? null })
}

function validate() {
    const requis: [Field, string][] = [['nom', 'Le nom'], ['organisme', 'L’organisme'], ['pourQui', 'Le public'], ['delai', 'Le délai'], ['montant', 'Le montant']]
    for (const [key, label] of requis) errors[key] = validateRequired(String(form[key] ?? ''), `${label} est obligatoire.`)
    errors.idCategorie = form.idCategorie ? undefined : 'Choisissez une catégorie.'
    errors.lienAide = form.lienAide.trim() && !/^https?:\/\/\S+$/.test(form.lienAide.trim()) ? 'Lien commençant par https:// attendu.' : undefined
    return !Object.values(errors).some(Boolean)
}

async function save() {
    message.value = null
    if (!validate()) return
    const body: AideCreate = {
        nom: form.nom.trim(),
        organisme: form.organisme.trim(),
        pourQui: form.pourQui.trim(),
        delai: form.delai.trim(),
        montant: form.montant.trim(),
        aSavoir: form.aSavoir.trim() || null,
        lienAide: form.lienAide.trim() || null,
        idCategorie: form.idCategorie!,
        idContact: form.idContact,
    }
    saving.value = true
    try {
        const saved = creating.value ? await aides.create(body) : await aides.update(selectedId.value!, body)
        await refresh()
        edit(saved)
        message.value = { type: 'success', text: 'Aide enregistrée : visible dans les résultats du simulateur.' }
    }
    catch (err) {
        const { message: text, fields } = parseApiError(err)
        for (const key of Object.keys(form) as Field[]) errors[key] = firstFieldError(fields, key)
        message.value = { type: 'error', text }
    }
    finally {
        saving.value = false
    }
}

async function remove() {
    if (!selected.value || !window.confirm(`Supprimer l’aide « ${selected.value.nom} » et ses étapes ?`)) return
    saving.value = true
    try {
        await aides.remove(selected.value.id)
        selectedId.value = null
        await refresh()
    }
    catch (err) {
        message.value = { type: 'error', text: parseApiError(err).message }
    }
    finally {
        saving.value = false
    }
}

// Étapes de l'aide sélectionnée
const nouvelleEtape = ref('')
const etapeEditee = ref<number | null>(null)
const etapeTexte = ref('')
const etapeErreur = ref('')

async function etapeAction(action: () => Promise<unknown>) {
    etapeErreur.value = ''
    try {
        await action()
        await refresh()
        return true
    }
    catch (err) {
        etapeErreur.value = parseApiError(err).message
        return false
    }
}
async function ajouterEtape() {
    const contenu = nouvelleEtape.value.trim()
    if (!selected.value || !contenu) return
    if (await etapeAction(() => aides.addEtape(selected.value!.id, { contenu }))) nouvelleEtape.value = ''
}
async function modifierEtape(id: number) {
    const contenu = etapeTexte.value.trim()
    if (!contenu) return
    if (await etapeAction(() => aides.updateEtape(id, { contenu }))) etapeEditee.value = null
}
async function deplacerEtape(index: number, sens: -1 | 1) {
    const etapes = selected.value?.etapes ?? []
    const a = etapes[index]
    const b = etapes[index + sens]
    if (!a || !b) return
    // Échange des numéros d'ordre des deux étapes
    await etapeAction(async () => {
        await aides.updateEtape(a.id, { ordre: b.ordre })
        await aides.updateEtape(b.id, { ordre: a.ordre })
    })
}
async function supprimerEtape(id: number) {
    if (!window.confirm('Supprimer cette étape ?')) return
    await etapeAction(() => aides.removeEtape(id))
}
</script>

<template>
    <AdminPageHeader title="Simulateur" subtitle="Les aides qui s’affichent dans les résultats du simulateur.">
        <LayoutBaseButton arrow class="!w-auto" :disabled="!cats.length" @click="nouveau">Ajouter une aide</LayoutBaseButton>
    </AdminPageHeader>

    <AdminFilters v-model="filtre" :options="filtres" label="Filtrer par catégorie d’aide" />

    <div class="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_440px]">
        <AdminPanel title="Aides du simulateur" :count="`${visibles.length} aide${visibles.length > 1 ? 's' : ''}`">
            <p v-if="status === 'pending' && !data" class="body text-gris-600">Chargement…</p>
            <FormAlert v-else-if="status === 'error'">Impossible de charger les aides.</FormAlert>
            <ul v-else-if="visibles.length" class="flex flex-col gap-1">
                <li v-for="aide in visibles" :key="aide.id">
                    <button
                        type="button"
                        class="flex w-full cursor-pointer items-center gap-4 rounded-m px-3 py-3 text-left hover:bg-background"
                        :class="{ 'bg-violet-50 hover:bg-violet-50': selectedId === aide.id }"
                        :aria-pressed="selectedId === aide.id"
                        @click="edit(aide)"
                    >
                        <span class="flex min-w-0 flex-1 flex-col">
                            <span class="text-[0.938rem] font-semibold text-prune">{{ aide.nom }}</span>
                            <span class="body text-gris-600">{{ aide.organisme }} · {{ aide.montant }}</span>
                        </span>
                        <span class="body hidden shrink-0 text-gris-600 md:block">{{ aide.etapes.length }} étape{{ aide.etapes.length > 1 ? 's' : '' }}</span>
                        <AdminBadge tone="mint">{{ categorieLabel(aide.idCategorie) }}</AdminBadge>
                    </button>
                </li>
            </ul>
            <LayoutBaseEmptyState v-else icon="/icons/menu/etoile.svg" title="Aucune aide" :text="cats.length ? 'Ajoutez la première aide de votre IUT.' : 'Créez d’abord une catégorie d’aide ci-dessous.'" />
        </AdminPanel>

        <div class="flex flex-col gap-5 xl:sticky xl:top-8">
            <AdminPanel :title="creating ? 'Nouvelle aide' : selected ? 'Modifier l’aide' : 'Fiche aide'">
                <form v-if="creating || selected" class="flex flex-col gap-4" novalidate @submit.prevent="save">
                    <AdminInput v-model="form.nom" label="Nom de l’aide" required :error="errors.nom" />
                    <div class="flex gap-3">
                        <AdminInput v-model="form.organisme" label="Organisme" required placeholder="CAF, CROUS…" :error="errors.organisme" />
                        <AdminInput v-model="form.montant" label="Montant" required placeholder="Jusqu’à 200 €/mois" :error="errors.montant" />
                    </div>
                    <AdminInput v-model="form.pourQui" label="Pour qui ?" textarea :rows="2" required :error="errors.pourQui" />
                    <AdminInput v-model="form.delai" label="Délai" required placeholder="Réponse sous 2 mois" :error="errors.delai" />
                    <AdminInput v-model="form.aSavoir" label="À savoir" textarea :rows="3" :error="errors.aSavoir" />
                    <AdminInput v-model="form.lienAide" label="Lien officiel" type="url" placeholder="https://" :error="errors.lienAide" />
                    <AdminSelect v-model="form.idCategorie" label="Catégorie" required :options="cats.map(c => ({ value: c.id as number | null, label: c.label }))" :error="errors.idCategorie" />
                    <AdminSelect v-model="form.idContact" label="Contact associé" placeholder="Aucun" :options="contactList.map(c => ({ value: c.id as number | null, label: c.service }))" :error="errors.idContact" />
                    <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
                    <div class="flex flex-wrap items-center gap-3">
                        <button v-if="selected" type="button" class="body cursor-pointer font-semibold text-corail-strong hover:underline" :disabled="saving" @click="remove">Supprimer</button>
                        <LayoutBaseButton type="submit" arrow :loading="saving" class="ml-auto !w-auto">{{ creating ? 'Créer l’aide' : 'Enregistrer' }}</LayoutBaseButton>
                    </div>
                </form>
                <LayoutBaseEmptyState v-else icon="/icons/menu/etoile.svg" title="Aucune aide sélectionnée" text="Choisissez une aide dans la liste ou ajoutez-en une." />
            </AdminPanel>

            <AdminPanel v-if="selected" title="Étapes pour en bénéficier" :count="`${selected.etapes.length}`">
                <FormAlert v-if="etapeErreur">{{ etapeErreur }}</FormAlert>
                <ol class="flex flex-col gap-2">
                    <li v-for="(etape, index) in selected.etapes" :key="etape.id" class="flex items-start gap-3 rounded-m bg-background p-3">
                        <span class="body flex size-6 shrink-0 items-center justify-center rounded-full bg-violet-50 font-semibold text-violet">{{ index + 1 }}</span>
                        <div v-if="etapeEditee === etape.id" class="flex flex-1 flex-col gap-2">
                            <textarea v-model="etapeTexte" rows="2" aria-label="Texte de l’étape" class="w-full rounded-s border border-gris-300 px-3 py-2 text-[0.938rem] text-prune outline-none focus:border-violet" />
                            <div class="flex gap-3">
                                <button type="button" class="body cursor-pointer font-semibold text-violet" @click="modifierEtape(etape.id)">Enregistrer</button>
                                <button type="button" class="body cursor-pointer text-gris-600" @click="etapeEditee = null">Annuler</button>
                            </div>
                        </div>
                        <template v-else>
                            <p class="body flex-1 text-prune">{{ etape.contenu }}</p>
                            <div class="flex shrink-0 items-center gap-1">
                                <button type="button" class="cursor-pointer rounded-s px-1 text-gris-600 hover:text-violet disabled:opacity-30" :disabled="index === 0" :aria-label="`Monter l’étape ${index + 1}`" @click="deplacerEtape(index, -1)">↑</button>
                                <button type="button" class="cursor-pointer rounded-s px-1 text-gris-600 hover:text-violet disabled:opacity-30" :disabled="index === selected.etapes.length - 1" :aria-label="`Descendre l’étape ${index + 1}`" @click="deplacerEtape(index, 1)">↓</button>
                                <button type="button" class="body cursor-pointer px-1 text-violet hover:underline" @click="etapeEditee = etape.id; etapeTexte = etape.contenu">Modifier</button>
                                <button type="button" class="body cursor-pointer px-1 text-corail-strong hover:underline" @click="supprimerEtape(etape.id)">Supprimer</button>
                            </div>
                        </template>
                    </li>
                </ol>
                <form class="flex gap-2" @submit.prevent="ajouterEtape">
                    <input v-model="nouvelleEtape" placeholder="Nouvelle étape" aria-label="Texte de la nouvelle étape" class="flex-1 rounded-m border border-gris-300 px-4 py-3 text-[0.938rem] text-prune outline-none focus:border-violet">
                    <button type="submit" class="cursor-pointer rounded-m bg-violet px-5 text-[0.938rem] font-semibold text-white hover:bg-violet-700 disabled:opacity-60" :disabled="!nouvelleEtape.trim()">Ajouter</button>
                </form>
            </AdminPanel>
        </div>
    </div>

    <AdminCategoryManager kind="aides" @changed="refreshCats(); refresh()" />
</template>
