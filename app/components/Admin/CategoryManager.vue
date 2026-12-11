<script setup lang="ts">
/** Gestion des catégories d'une ressource (contenus, contacts ou aides) : ajout, renommage, suppression. */
interface Props {
    kind: CategoryKind
}
const props = defineProps<Props>()
const emit = defineEmits<{ changed: [] }>()

const { categories } = useAdmin()
const { data: list, refresh } = await useAsyncData(`admin-categories-${props.kind}`, () => categories.list(props.kind), { default: () => [] })

const open = ref(false)
const nouveau = ref('')
const editing = ref<number | null>(null)
const editLabel = ref('')
const busy = ref(false)
const message = ref('')

async function run(action: () => Promise<unknown>, overrides: Record<number, string> = {}) {
    message.value = ''
    busy.value = true
    try {
        await action()
        await refresh()
        emit('changed')
        return true
    }
    catch (err) {
        message.value = parseApiError(err, overrides).message
        return false
    }
    finally {
        busy.value = false
    }
}

async function add() {
    const label = nouveau.value.trim()
    if (!label) return
    if (await run(() => categories.create(props.kind, { label }), { 409: 'Cette catégorie existe déjà.' })) nouveau.value = ''
}
async function rename(id: number) {
    const label = editLabel.value.trim()
    if (!label) return
    if (await run(() => categories.update(props.kind, id, { label }), { 409: 'Cette catégorie existe déjà.' })) editing.value = null
}
async function remove(id: number, label: string) {
    if (!window.confirm(`Supprimer la catégorie « ${label} » ?`)) return
    await run(() => categories.remove(props.kind, id), { 409: 'Impossible : cette catégorie est encore utilisée.' })
}
</script>

<template>
    <div class="flex flex-col gap-3">
        <button
            type="button"
            class="body cursor-pointer self-start font-semibold text-violet hover:underline"
            :aria-expanded="open"
            @click="open = !open"
        >
            {{ open ? 'Masquer les catégories' : `Gérer les catégories (${list.length})` }}
        </button>

        <div v-if="open" class="flex flex-col gap-3 rounded-l bg-white p-5 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <FormAlert v-if="message">{{ message }}</FormAlert>
            <ul class="flex flex-col divide-y divide-violet-50">
                <li v-for="category in list" :key="category.id" class="flex items-center gap-3 py-2">
                    <template v-if="editing === category.id">
                        <input
                            v-model="editLabel"
                            class="flex-1 rounded-s border border-gris-300 px-3 py-2 text-[0.938rem] text-prune outline-none focus:border-violet"
                            :aria-label="`Nouveau nom pour ${category.label}`"
                            @keydown.enter.prevent="rename(category.id)"
                        >
                        <button type="button" class="body cursor-pointer font-semibold text-violet" :disabled="busy" @click="rename(category.id)">Enregistrer</button>
                        <button type="button" class="body cursor-pointer text-gris-600" @click="editing = null">Annuler</button>
                    </template>
                    <template v-else>
                        <span class="body flex-1 font-semibold text-prune">{{ category.label }}</span>
                        <button type="button" class="body cursor-pointer text-violet hover:underline" @click="editing = category.id; editLabel = category.label">Renommer</button>
                        <button type="button" class="body cursor-pointer text-corail-strong hover:underline" :disabled="busy" @click="remove(category.id, category.label)">Supprimer</button>
                    </template>
                </li>
                <li v-if="!list.length" class="body py-2 text-gris-600">Aucune catégorie pour l’instant.</li>
            </ul>
            <form class="flex gap-2" @submit.prevent="add">
                <input
                    v-model="nouveau"
                    placeholder="Nouvelle catégorie"
                    aria-label="Nom de la nouvelle catégorie"
                    class="flex-1 rounded-m border border-gris-300 px-4 py-3 text-[0.938rem] text-prune outline-none focus:border-violet"
                >
                <button type="submit" class="cursor-pointer rounded-m bg-violet px-5 text-[0.938rem] font-semibold text-white hover:bg-violet-700 disabled:opacity-60" :disabled="busy || !nouveau.trim()">
                    Ajouter
                </button>
            </form>
        </div>
    </div>
</template>
