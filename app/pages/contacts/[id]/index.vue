<script setup lang="ts">
const route = useRoute()
const { user } = useAuth()
const { trouver } = useContacts()

const id = Number(route.params.id)
const { data, status } = await useAsyncData(`contact-${id}`, () =>
    Number.isInteger(id) && id > 0 ? trouver(id, user.value?.idIut ?? null) : Promise.resolve(null),
)

const contact = computed(() => data.value?.contact ?? null)
const categorie = computed(() => data.value?.categories.find(c => c.id === contact.value?.idCategorie)?.label ?? null)
const telephone = computed(() => formatTelephone(contact.value?.telephone ?? null))
const points = computed(() => contact.value ? contactsVersPoints([contact.value]).map(p => ({ ...p, label: data.value?.iut.nom, to: undefined })) : [])

useSeoMeta({ title: () => `${contact.value?.service ?? 'Contact'} · HelpMMI` })

// Modèle de message : prérempli avec le service et l'année de l'étudiant·e
const annee = computed(() => user.value ? anneeLabel(user.value.anneeEtude) : null)
const modele = computed(() => {
    if (!contact.value) return null
    const objet = `Demande d’information – ${contact.value.service}`
    const corps = [
        'Bonjour,',
        '',
        `Je suis étudiant·e en BUT MMI${annee.value ? ` (${annee.value})` : ''} et je souhaiterais avoir des informations concernant…`,
        '',
        'Merci d’avance pour votre réponse.',
        '',
        user.value ? `${user.value.prenom} ${user.value.nom}` : '',
    ].join('\n')
    return { objet, corps, lien: `mailto:${contact.value.mail}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}` }
})

// Partage : feuille de partage du téléphone, sinon copie du lien
const partageMessage = ref('')
async function partager() {
    if (!contact.value) return
    const url = window.location.href
    try {
        if (navigator.share) {
            await navigator.share({ title: contact.value.service, text: `${contact.value.service} – HelpMMI`, url })
            return
        }
        await navigator.clipboard.writeText(url)
        partageMessage.value = 'Lien copié.'
    }
    catch {
        // Partage annulé par l'utilisateur : rien à faire.
    }
}
</script>

<template>
    <header class="flex h-16 w-full items-center">
        <LayoutBaseButtonIcon icon="/icons/retour.svg" label="Retour à l’annuaire" to="/contacts" />
        <h1 class="flex-1 text-center text-base font-semibold leading-[1.375rem] text-prune">Contact</h1>
        <button
            v-if="contact"
            type="button"
            class="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-m border border-violet-100 bg-white hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet"
            aria-label="Partager ce contact"
            @click="partager"
        >
            <span class="size-5 bg-prune" :style="{ maskImage: 'url(/icons/menu/partager.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
        </button>
        <span v-else class="size-[42px] shrink-0" aria-hidden="true" />
    </header>
    <p v-if="partageMessage" class="body -mt-2 text-right text-mint-strong" role="status">{{ partageMessage }}</p>

    <p v-if="status === 'pending'" class="body text-gris-600">Chargement…</p>

    <template v-else-if="contact">
        <CarteMap :points="points" show-labels :label="`Plan : ${contact.service}`" class="h-[170px]" />

        <div class="flex flex-col gap-2">
            <div v-if="categorie" class="flex gap-[6px]">
                <AdminBadge tone="violet">{{ categorie }}</AdminBadge>
            </div>
            <h2 class="text-[1.625rem] font-extrabold leading-8 text-prune">{{ contact.service }}</h2>
            <p class="body text-gris-600">{{ data?.iut.nom }}</p>
        </div>

        <!-- Infos pratiques -->
        <ul class="flex flex-col gap-[14px] rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]">
            <li v-if="contact.horaires" class="flex items-start gap-3">
                <span class="flex size-9 shrink-0 items-center justify-center rounded-m bg-violet-50">
                    <span class="size-[18px] bg-violet" :style="{ maskImage: 'url(/icons/menu/horaire.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                </span>
                <span class="flex flex-col gap-[2px]">
                    <span class="body font-semibold text-prune">{{ contact.horaires }}</span>
                    <span class="body text-gris-600">Horaires d’accueil</span>
                </span>
            </li>
            <li v-if="telephone" class="flex items-start gap-3">
                <span class="flex size-9 shrink-0 items-center justify-center rounded-m bg-violet-50">
                    <span class="size-[18px] bg-violet" :style="{ maskImage: 'url(/icons/menu/telephone.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                </span>
                <span class="flex flex-col gap-[2px]">
                    <a :href="telephone.lien" class="body font-semibold text-prune no-underline hover:underline">{{ telephone.affiche }}</a>
                    <span class="body text-gris-600">Téléphone</span>
                </span>
            </li>
            <li class="flex items-start gap-3">
                <span class="flex size-9 shrink-0 items-center justify-center rounded-m bg-violet-50">
                    <span class="size-[18px] bg-violet" :style="{ maskImage: 'url(/icons/mail.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                </span>
                <span class="flex min-w-0 flex-col gap-[2px]">
                    <a :href="`mailto:${contact.mail}`" class="body break-all font-semibold text-prune no-underline hover:underline">{{ contact.mail }}</a>
                    <span class="body text-gris-600">E-mail</span>
                </span>
            </li>
        </ul>

        <section class="flex flex-col gap-2" aria-labelledby="a-quoi-sert">
            <h2 id="a-quoi-sert" class="text-prune">À quoi sert ce service ?</h2>
            <p class="leading-[22px] text-gris-600">{{ contact.description }}</p>
            <LayoutBaseListenButton :text="`${contact.service}. ${contact.description}`" />
        </section>

        <div class="flex gap-[10px]">
            <LayoutBaseButton v-if="telephone" :to="telephone.lien">Appeler</LayoutBaseButton>
            <LayoutBaseButton :to="`mailto:${contact.mail}`" :variant="telephone ? 'secondary' : 'primary'">Écrire</LayoutBaseButton>
        </div>

        <!-- Modèle de message -->
        <section v-if="modele" class="flex flex-col gap-3 rounded-l bg-yellow-weak p-4" aria-labelledby="modele-titre">
            <div class="flex items-center gap-[10px]">
                <span class="size-[22px] bg-prune" :style="{ maskImage: 'url(/icons/mail.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
                <h3 id="modele-titre" class="text-prune">Pas sûr·e de quoi écrire ?</h3>
            </div>
            <div class="body flex flex-col gap-[6px] rounded-m bg-white p-[14px]">
                <p class="body font-semibold text-prune">Objet : {{ modele.objet }}</p>
                <p class="body whitespace-pre-line text-gris-600">{{ modele.corps }}</p>
            </div>
            <a
                :href="modele.lien"
                class="flex h-[52px] items-center justify-center rounded-m bg-white text-[0.938rem] font-semibold text-violet no-underline hover:bg-violet-50 hover:no-underline"
            >Utiliser ce modèle</a>
        </section>

        <NuxtLink to="/faq/poser-une-question" class="mx-auto flex items-center gap-2 text-gris-600 no-underline hover:underline">
            <span class="size-4 bg-gris-600" :style="{ maskImage: 'url(/icons/menu/signaler.svg)', maskSize: 'contain', maskRepeat: 'no-repeat' }" aria-hidden="true" />
            Une info est fausse ? Signale-la
        </NuxtLink>
    </template>

    <LayoutBaseEmptyState v-else icon="/icons/menu/telephone.svg" title="Contact introuvable" text="Ce contact n’existe plus ou a été déplacé.">
        <NuxtLink to="/contacts" class="no-underline hover:underline">Voir l’annuaire</NuxtLink>
    </LayoutBaseEmptyState>
</template>
