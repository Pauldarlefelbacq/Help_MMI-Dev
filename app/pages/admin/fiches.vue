<script setup lang="ts">
import type { TextContent } from '~/types/types'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Fiches & livret · Back-office HelpMMI' })

const { contenus, categories } = useAdmin()

// Onglets = catégories de contenu de l'IUT (ex. Livret Lutile, Fiches locales, Check-lists)
const { data: cats, refresh: refreshCats } = await useAsyncData('admin-categories-contenus', () => categories.list('contenus'), { default: () => [] })
const onglet = ref<number | null>(null)
const recherche = ref('')

const { data, status, refresh } = await useAsyncData(
    'admin-contenus',
    () => contenus.list({ idCategorie: onglet.value ?? undefined }),
    { watch: [onglet] },
)

const onglets = computed(() => [
    { value: null, label: 'Tous' },
    ...cats.value.map(c => ({ value: c.id as number | null, label: c.label })),
])
const visibles = computed(() => {
    const q = recherche.value.trim().toLowerCase()
    const items = data.value?.items ?? []
    return q ? items.filter(c => c.text.toLowerCase().includes(q)) : items
})
const titre = (c: TextContent) => c.text.trim().split('\n')[0] || 'Sans titre'

// Éditeur
const selectedId = ref<number | null>(null)
const creating = ref(false)
const form = reactive({ text: '', publie: false, idCategorie: null as number | null })
const errors = reactive<{ text?: string }>({})
const message = ref<{ type: 'success' | 'error', text: string } | null>(null)
const saving = ref(false)
const selected = computed(() => data.value?.items.find(c => c.id === selectedId.value) ?? null)

function edit(contenu: TextContent) {
    creating.value = false
    selectedId.value = contenu.id
    Object.assign(form, { text: contenu.text, publie: !contenu.isDraft, idCategorie: contenu.idCategorie })
    delete errors.text
    message.value = null
}
function nouveau() {
    creating.value = true
    selectedId.value = null
    Object.assign(form, { text: '', publie: false, idCategorie: onglet.value })
    delete errors.text
    message.value = null
}

async function save() {
    message.value = null
    errors.text = validateRequired(form.text, 'Le contenu ne peut pas être vide.')
    if (errors.text) return
    const body = { text: form.text.trim(), isDraft: !form.publie, idCategorie: form.idCategorie }
    saving.value = true
    try {
        const saved = creating.value
            ? await contenus.create(body)
            : await contenus.update(selectedId.value!, body)
        await refresh()
        edit(saved)
        message.value = { type: 'success', text: saved.isDraft ? 'Brouillon enregistré : invisible pour les étudiants.' : 'Publié : visible tout de suite dans l’appli.' }
    }
    catch (err) {
        const { message: text, fields } = parseApiError(err)
        errors.text = firstFieldError(fields, 'text')
        message.value = { type: 'error', text }
    }
    finally {
        saving.value = false
    }
}

async function remove() {
    if (!selectedId.value || !window.confirm('Supprimer ce contenu ? Ses signalements et les favoris associés seront aussi supprimés.')) return
    saving.value = true
    try {
        await contenus.remove(selectedId.value)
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
</script>

<template>
    <AdminPageHeader title="Fiches & livret" subtitle="Le livret Lutile, les fiches locales et les check-lists de l’espace.">
        <LayoutBaseButton arrow class="!w-auto" @click="nouveau">Nouveau contenu</LayoutBaseButton>
    </AdminPageHeader>

    <AdminFilters v-model="onglet" :options="onglets" label="Catégorie de contenu" />

    <div class="grid items-start gap-5 xl:grid-cols-[400px_minmax(0,1fr)]">
        <AdminPanel :title="`${visibles.length} contenu${visibles.length > 1 ? 's' : ''}`">
            <AdminInput v-model="recherche" label="Rechercher" type="search" placeholder="Titre ou texte" />
            <p v-if="status === 'pending' && !data" class="body text-gris-600">Chargement…</p>
            <FormAlert v-else-if="status === 'error'">Impossible de charger les contenus.</FormAlert>
            <ol v-else-if="visibles.length" class="flex flex-col gap-1">
                <li v-for="(contenu, index) in visibles" :key="contenu.id">
                    <button
                        type="button"
                        class="flex w-full cursor-pointer items-center gap-3 rounded-m px-3 py-3 text-left hover:bg-background"
                        :class="{ 'bg-violet-50 hover:bg-violet-50': selectedId === contenu.id }"
                        :aria-pressed="selectedId === contenu.id"
                        @click="edit(contenu)"
                    >
                        <span
                            class="flex size-7 shrink-0 items-center justify-center rounded-s text-[0.75rem] font-semibold"
                            :class="selectedId === contenu.id ? 'bg-violet text-white' : 'bg-violet-50 text-violet'"
                        >{{ index + 1 }}</span>
                        <span class="flex-1 truncate text-[0.938rem] font-semibold text-prune">{{ titre(contenu) }}</span>
                        <AdminBadge :tone="contenu.isDraft ? 'gris' : 'mint'">{{ contenu.isDraft ? 'Brouillon' : 'Publié' }}</AdminBadge>
                    </button>
                </li>
            </ol>
            <LayoutBaseEmptyState v-else icon="/icons/nav/livret.svg" title="Aucun contenu" text="Créez le premier contenu de cette catégorie." />
        </AdminPanel>

        <AdminPanel :title="creating ? 'Nouveau contenu' : selected ? titre(selected) : 'Éditeur'">
            <template #actions>
                <AdminBadge v-if="creating || selected" :tone="form.publie ? 'mint' : 'gris'">{{ form.publie ? 'Publié' : 'Brouillon' }}</AdminBadge>
            </template>
            <form v-if="creating || selected" class="flex flex-col gap-4" novalidate @submit.prevent="save">
                <AdminSelect
                    v-model="form.idCategorie"
                    label="Catégorie"
                    placeholder="Sans catégorie"
                    :options="cats.map(c => ({ value: c.id as number | null, label: c.label }))"
                />
                <AdminInput
                    v-model="form.text"
                    label="Contenu"
                    textarea
                    :rows="14"
                    required
                    hint="La première ligne sert de titre dans l’appli."
                    :error="errors.text"
                />
                <div class="rounded-m bg-background px-4">
                    <FormSwitch v-model="form.publie" label="Visible dans l’appli" description="Désactivé : le contenu reste un brouillon, visible seulement par les administrateurs." />
                </div>
                <p v-if="selected" class="body text-gris-600">
                    Créé le {{ dateCourte(selected.dateCreation) }}<template v-if="selected.dateModification"> · modifié le {{ dateCourte(selected.dateModification) }}</template>
                </p>
                <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
                <div class="flex flex-wrap items-center gap-3">
                    <button v-if="selected" type="button" class="body cursor-pointer font-semibold text-corail-strong hover:underline" :disabled="saving" @click="remove">Supprimer</button>
                    <LayoutBaseButton type="submit" arrow :loading="saving" class="ml-auto !w-auto">{{ form.publie ? 'Publier' : 'Enregistrer le brouillon' }}</LayoutBaseButton>
                </div>
            </form>
            <LayoutBaseEmptyState v-else icon="/icons/nav/livret.svg" title="Aucun contenu sélectionné" text="Choisissez un contenu dans la liste ou créez-en un." />
        </AdminPanel>
    </div>

    <AdminCategoryManager kind="contenus" @changed="refreshCats(); refresh()" />
</template>
