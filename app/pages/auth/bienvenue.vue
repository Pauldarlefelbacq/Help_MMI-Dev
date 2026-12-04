<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Bienvenue · HelpMMI' })

const slides = [
    {
        image: '/images/bienvenue-1.png',
        title: 'Toutes tes aides étudiantes, en un clic.',
        text: 'Bourses, logement, santé, contacts de l’IUT… HelpMMI réunit tout au même endroit, en langage clair.',
    },
    {
        image: '/images/bienvenue-2.png',
        title: 'Trouve tes aides en 2 minutes',
        text: 'Réponds à 4 questions : le simulateur te montre les bourses, APL et aides auxquelles tu as sans doute droit.',
    },
    {
        image: '/images/bienvenue-3.png',
        title: 'Ton BUT MMI, et des parrains pour t’aider',
        text: 'Emploi du temps, cours, notes… et des étudiant·es de 2e et 3e année pour te débloquer en dev, design ou com.',
    },
]

const current = ref(0)
const slide = computed(() => slides[current.value]!)

function next() {
    current.value = (current.value + 1) % slides.length
}

// Balayage horizontal sur mobile
let touchStartX = 0
function onTouchStart(event: TouchEvent) {
    touchStartX = event.touches[0]?.clientX ?? 0
}
function onTouchEnd(event: TouchEvent) {
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX
    if (Math.abs(delta) < 40) return
    current.value = Math.min(Math.max(current.value + (delta < 0 ? 1 : -1), 0), slides.length - 1)
}
</script>

<template>
    <!-- Décor : cercles de couleur en arrière-plan -->
    <span class="pointer-events-none absolute left-[230px] top-[90px] size-[220px] rounded-full bg-violet-100" aria-hidden="true" />
    <span class="pointer-events-none absolute -left-[90px] top-[330px] size-[170px] rounded-full bg-mint-weak" aria-hidden="true" />
    <span class="pointer-events-none absolute left-[280px] top-[430px] size-[60px] rounded-full bg-yellow-weak" aria-hidden="true" />

    <div class="relative flex flex-col items-center pt-6">
        <LayoutBaseLogo />

        <section
            class="flex w-full flex-col items-center"
            aria-roledescription="carrousel"
            aria-label="Présentation de HelpMMI"
            @touchstart.passive="onTouchStart"
            @touchend="onTouchEnd"
        >
            <button type="button" class="cursor-pointer" aria-label="Diapositive suivante" @click="next">
                <img :src="slide.image" alt="" class="h-[400px] w-[362px] max-w-full object-contain">
            </button>

            <div class="flex flex-col gap-[10px] text-center" aria-live="polite">
                <h1 class="text-prune">{{ slide.title }}</h1>
                <p class="leading-[22px] text-gris-600">{{ slide.text }}</p>
            </div>

            <div class="flex gap-[6px] pb-6 pt-[18px]">
                <button
                    v-for="(item, index) in slides"
                    :key="item.image"
                    type="button"
                    class="h-2 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                    :class="index === current ? 'w-6 bg-violet' : 'w-2 bg-violet-100'"
                    :aria-label="`Diapositive ${index + 1} sur ${slides.length}`"
                    :aria-current="index === current ? 'true' : undefined"
                    @click="current = index"
                />
            </div>
        </section>

        <div class="flex w-full flex-col gap-3">
            <LayoutBaseButton to="/auth/register" arrow>Créer mon compte</LayoutBaseButton>
            <LayoutBaseButton to="/auth/login" variant="secondary">J’ai déjà un compte</LayoutBaseButton>
        </div>
    </div>
</template>
