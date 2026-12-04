<script setup lang="ts">
useSeoMeta({ title: 'Accessibilité & lecture · HelpMMI' })

const preferences = usePreferences()
</script>

<template>
    <LayoutHeader title="Accessibilité & lecture" back-to="/profil" />

    <div class="flex w-full items-center gap-3 rounded-l bg-mint-weak px-[14px]">
        <span class="flex size-[38px] shrink-0 items-center justify-center rounded-m bg-white">
            <img src="/icons/livret.svg" alt="" class="size-5">
        </span>
        <FormSwitch
            v-model="preferences.lectureFacilitee"
            label="Lecture facilitée"
            description="Texte plus grand et plus espacé (dyslexie, malvoyance)."
        />
    </div>

    <section class="flex flex-col gap-2 rounded-l bg-white p-4 shadow-[0_4px_16px_rgba(48,36,65,0.06)]" aria-labelledby="apercu-titre">
        <h2 id="apercu-titre" class="text-xs font-semibold uppercase text-gris-600">Aperçu</h2>
        <h3 class="text-prune">Bourse sur critères sociaux</h3>
        <p class="text-gris-600">
            Une aide du CROUS versée chaque mois pendant l’année universitaire, selon les revenus de ta famille.
        </p>
    </section>

    <p class="body text-gris-600">Ce réglage s’applique à toute l’application et reste enregistré sur ce téléphone.</p>
</template>
