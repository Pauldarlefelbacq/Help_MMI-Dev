<script setup lang="ts">
useSeoMeta({ title: 'Livret Lutile · HelpMMI' })

const { data: chapitres, status } = await useLivret().chapitres()
const { estFait } = useProgression('livret')

const recherche = ref('')
const numerotes = computed(() => chapitres.value.map((c, i) => ({ ...decouperContenu(c.text), id: c.id, text: c.text, numero: i + 1 })))
const visibles = computed(() => numerotes.value.filter(c => c.text.toLowerCase().includes(recherche.value.trim().toLowerCase())))
const lus = computed(() => chapitres.value.filter(c => estFait(String(c.id))).length)
</script>

<template>
    <LayoutBaseBanner title="Livret Lutile" tone="yellow">
        <div class="flex items-center gap-4">
            <span class="flex size-[72px] shrink-0 items-center justify-center rounded-l bg-white">
                <span class="size-9 bg-violet" :style="{ maskImage: 'url(/icons/menu/livret.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }" aria-hidden="true" />
            </span>
            <div class="flex flex-col gap-1">
                <h1 class="text-prune">Le guide pratique de ton IUT</h1>
                <p v-if="chapitres.length" class="body text-gris-600">{{ chapitres.length }} chapitre{{ chapitres.length > 1 ? 's' : '' }}</p>
            </div>
        </div>
        <template v-if="chapitres.length">
            <LayoutBaseProgressBar label="Ta progression" :value="lus" :max="chapitres.length" />
            <LayoutBaseSearch v-model="recherche" label="Chercher dans le livret" placeholder="Chercher dans le livret…" />
        </template>
    </LayoutBaseBanner>

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>
    <FormAlert v-else-if="status === 'error'">Impossible de charger le livret. Réessaie plus tard.</FormAlert>
    <LayoutBaseEmptyState v-else-if="!chapitres.length" icon="/icons/livret.svg" title="Le livret arrive" text="Ton IUT n’a pas encore publié de chapitre." />
    <template v-else>
        <section class="flex flex-col gap-3" aria-labelledby="chapitres">
            <h2 id="chapitres" class="text-prune">Les chapitres</h2>
            <LivretLinkItem
                v-for="chapitre in visibles"
                :key="chapitre.id"
                :to="`/livret/chapitres/${chapitre.numero}`"
                :overline="`Chapitre ${chapitre.numero}`"
                :title="chapitre.titre"
                :subtitle="chapitre.lignes[0]"
                :done="estFait(String(chapitre.id))"
            />
            <p v-if="!visibles.length" class="body text-gris-600">Aucun chapitre ne correspond.</p>
        </section>
    </template>

    <NuxtLink to="/checklists" class="no-underline hover:underline">Mes check-lists</NuxtLink>
</template>
