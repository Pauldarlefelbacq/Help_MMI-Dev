<script setup lang="ts">
import type { Contact, ContactCreate, ContactPatch } from '~/types/types'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Contacts · Back-office HelpMMI' })

const { contacts, categories } = useAdmin()

const [{ data: list, status, refresh }, { data: cats, refresh: refreshCats }] = await Promise.all([
    useAsyncData('admin-contacts', () => contacts.list(), { default: () => [] }),
    useAsyncData('admin-categories-contacts', () => categories.list('contacts'), { default: () => [] }),
])

const filtre = ref<number | null>(null)
const filtres = computed(() => [
    { value: null, label: 'Tous', count: list.value.length },
    ...cats.value.map(c => ({ value: c.id as number | null, label: c.label, count: list.value.filter(x => x.idCategorie === c.id).length })),
])
const visibles = computed(() => filtre.value === null ? list.value : list.value.filter(c => c.idCategorie === filtre.value))
const categorieLabel = (id: number) => cats.value.find(c => c.id === id)?.label ?? '—'

// L'API stocke le téléphone en entier : on retire la ponctuation à l'envoi, on remet le 0 à l'affichage.
const telephoneAffiche = (tel: number | null) => tel === null ? '' : String(tel).padStart(10, '0').replace(/(\d{2})(?=\d)/g, '$1 ')

// Formulaire (création ou modification)
const selectedId = ref<number | null>(null)
const creating = ref(false)
const form = reactive({ service: '', description: '', mail: '', telephone: '', horaires: '', lat: '', lng: '', idCategorie: null as number | null })
type Field = keyof typeof form
const errors = reactive<Partial<Record<Field, string>>>({})
const message = ref<{ type: 'success' | 'error', text: string } | null>(null)
const saving = ref(false)

function reset() {
    for (const key of Object.keys(errors) as Field[]) delete errors[key]
    message.value = null
}
function edit(contact: Contact) {
    reset()
    creating.value = false
    selectedId.value = contact.id
    Object.assign(form, {
        service: contact.service,
        description: contact.description,
        mail: contact.mail,
        telephone: telephoneAffiche(contact.telephone),
        horaires: contact.horaires ?? '',
        lat: contact.lat === null ? '' : String(contact.lat),
        lng: contact.lng === null ? '' : String(contact.lng),
        idCategorie: contact.idCategorie,
    })
}
function nouveau() {
    reset()
    creating.value = true
    selectedId.value = null
    Object.assign(form, { service: '', description: '', mail: '', telephone: '', horaires: '', lat: '', lng: '', idCategorie: filtre.value ?? cats.value[0]?.id ?? null })
}

/** '' → null, « 47,51 » ou « 47.51 » → 47.51, texte invalide → undefined */
function coordonnee(value: string): number | null | undefined {
    const v = value.trim().replace(',', '.')
    if (!v) return null
    const n = Number(v)
    return Number.isFinite(n) ? n : undefined
}

// Position partagée entre la carte (clic / glisser) et les champs latitude / longitude
const position = computed<{ lat: number, lng: number } | null>({
    get() {
        const lat = coordonnee(form.lat)
        const lng = coordonnee(form.lng)
        return typeof lat === 'number' && typeof lng === 'number' && Math.abs(lat) <= 90 && Math.abs(lng) <= 180
            ? { lat, lng }
            : null
    },
    set(value) {
        form.lat = value ? String(value.lat) : ''
        form.lng = value ? String(value.lng) : ''
        delete errors.lat
        delete errors.lng
    },
})

function validate() {
    errors.service = validateRequired(form.service, 'Le nom du service est obligatoire.')
    errors.description = validateRequired(form.description, 'Expliquez à quoi sert ce service.')
    errors.mail = validateEmail(form.mail)
    errors.idCategorie = form.idCategorie ? undefined : 'Choisissez une catégorie.'
    const digits = form.telephone.replace(/\D/g, '')
    errors.telephone = form.telephone.trim() && !/^\d{9,10}$/.test(digits) ? 'Numéro à 10 chiffres attendu.' : undefined
    // Position : les deux coordonnées ensemble, ou aucune
    const lat = coordonnee(form.lat)
    const lng = coordonnee(form.lng)
    errors.lat = lat === undefined || (lat !== null && Math.abs(lat) > 90) ? 'Latitude entre -90 et 90 (ex. 47.5101).' : undefined
    errors.lng = lng === undefined || (lng !== null && Math.abs(lng) > 180) ? 'Longitude entre -180 et 180 (ex. 6.8006).' : undefined
    if (!errors.lat && !errors.lng && (lat === null) !== (lng === null)) errors.lng = 'Renseignez la latitude et la longitude ensemble.'
    errors.horaires = form.horaires.length > 200 ? '200 caractères maximum.' : undefined
    return !Object.values(errors).some(Boolean)
}

async function save() {
    message.value = null
    if (!validate()) return
    const digits = form.telephone.replace(/\D/g, '')
    const body = {
        service: form.service.trim(),
        description: form.description.trim(),
        mail: form.mail.trim(),
        telephone: digits ? Number(digits) : null,
        horaires: form.horaires.trim() || null,
        lat: coordonnee(form.lat) ?? null,
        lng: coordonnee(form.lng) ?? null,
        idCategorie: form.idCategorie!,
    }
    saving.value = true
    try {
        const saved = creating.value
            ? await contacts.create(body satisfies ContactCreate)
            : await contacts.update(selectedId.value!, body satisfies ContactPatch)
        await refresh()
        edit(saved)
        message.value = { type: 'success', text: 'Fiche enregistrée : elle est visible tout de suite dans l’appli.' }
    }
    catch (err) {
        const { message: text, fields } = parseApiError(err)
        for (const key of ['service', 'description', 'mail', 'telephone', 'horaires', 'lat', 'lng', 'idCategorie'] as Field[]) errors[key] = firstFieldError(fields, key)
        message.value = { type: 'error', text }
    }
    finally {
        saving.value = false
    }
}

async function remove() {
    if (!selectedId.value || !window.confirm(`Supprimer la fiche « ${form.service} » ? Elle disparaîtra de l’appli.`)) return
    saving.value = true
    try {
        await contacts.remove(selectedId.value)
        selectedId.value = null
        await refresh()
    }
    catch (err) {
        message.value = { type: 'error', text: parseApiError(err, { 409: 'Ce contact est encore lié à une aide : retirez-le de l’aide d’abord.' }).message }
    }
    finally {
        saving.value = false
    }
}
</script>

<template>
    <AdminPageHeader title="Contacts" subtitle="Les fiches contact affichées dans l’appli des étudiants de votre IUT.">
        <LayoutBaseButton arrow class="!w-auto" :disabled="!cats.length" @click="nouveau">Ajouter un contact</LayoutBaseButton>
    </AdminPageHeader>

    <AdminFilters v-model="filtre" :options="filtres" label="Filtrer par catégorie" />

    <div class="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <AdminPanel title="Fiches contact" :count="`${visibles.length} contact${visibles.length > 1 ? 's' : ''}`">
            <p v-if="status === 'pending' && !list.length" class="body text-gris-600">Chargement…</p>
            <FormAlert v-else-if="status === 'error'">Impossible de charger les contacts.</FormAlert>
            <ul v-else-if="visibles.length" class="flex flex-col gap-1">
                <li v-for="contact in visibles" :key="contact.id">
                    <button
                        type="button"
                        class="flex w-full cursor-pointer items-center gap-4 rounded-m px-3 py-3 text-left hover:bg-background"
                        :class="{ 'bg-violet-50 hover:bg-violet-50': selectedId === contact.id }"
                        :aria-pressed="selectedId === contact.id"
                        @click="edit(contact)"
                    >
                        <span class="flex min-w-0 flex-1 flex-col">
                            <span class="text-[0.938rem] font-semibold text-prune">{{ contact.service }}</span>
                            <span class="body truncate text-gris-600">{{ contact.description }}</span>
                        </span>
                        <span class="body hidden shrink-0 text-gris-600 md:block">{{ contact.mail }}</span>
                        <AdminBadge tone="violet">{{ categorieLabel(contact.idCategorie) }}</AdminBadge>
                    </button>
                </li>
            </ul>
            <LayoutBaseEmptyState v-else icon="/icons/menu/telephone.svg" title="Aucun contact" :text="cats.length ? 'Ajoutez la première fiche contact de votre IUT.' : 'Créez d’abord une catégorie de contact ci-dessous.'" />
        </AdminPanel>

        <AdminPanel :title="creating ? 'Nouvelle fiche' : selectedId ? 'Modifier la fiche' : 'Fiche contact'" class="xl:sticky xl:top-8">
            <form v-if="creating || selectedId" class="flex flex-col gap-4" novalidate @submit.prevent="save">
                <AdminInput v-model="form.service" label="Nom du service" required :error="errors.service" />
                <AdminInput v-model="form.description" label="À quoi sert ce service ?" textarea :rows="4" required :error="errors.description" />
                <AdminInput v-model="form.mail" label="E-mail" type="email" required :error="errors.mail" />
                <AdminInput v-model="form.telephone" label="Téléphone" placeholder="03 81 00 00 00" :error="errors.telephone" />
                <AdminInput v-model="form.horaires" label="Horaires" placeholder="Lun–ven · 8 h 30 – 12 h" :error="errors.horaires" />
                <fieldset class="flex flex-col gap-3">
                    <legend class="mb-2 text-xs font-medium text-gris-600">Position sur la carte</legend>
                    <CartePicker v-model="position" :label="`Position de ${form.service || 'ce contact'}`" />
                    <div class="flex gap-3">
                        <AdminInput v-model="form.lat" label="Latitude" placeholder="47.5101" :error="errors.lat" />
                        <AdminInput v-model="form.lng" label="Longitude" placeholder="6.8006" :error="errors.lng" />
                    </div>
                </fieldset>
                <AdminSelect v-model="form.idCategorie" label="Catégorie" required :options="cats.map(c => ({ value: c.id as number | null, label: c.label }))" :error="errors.idCategorie" />
                <FormAlert v-if="message" :variant="message.type">{{ message.text }}</FormAlert>
                <LayoutBaseButton type="submit" arrow :loading="saving">{{ creating ? 'Créer la fiche' : 'Enregistrer' }}</LayoutBaseButton>
                <button v-if="!creating" type="button" class="body cursor-pointer self-center font-semibold text-corail-strong hover:underline" :disabled="saving" @click="remove">Supprimer cette fiche</button>
            </form>
            <LayoutBaseEmptyState v-else icon="/icons/menu/telephone.svg" title="Aucune fiche sélectionnée" text="Choisissez un contact dans la liste ou ajoutez-en un." />
        </AdminPanel>
    </div>

    <AdminCategoryManager kind="contacts" @changed="refreshCats(); refresh()" />
</template>
