<script setup lang="ts">
useSeoMeta({ title: 'Mon BUT MMI · HelpMMI' })
</script>

<template>
    <LayoutHeader title="Mon BUT MMI" />

    <section class="flex flex-col gap-3" aria-labelledby="semestres">
        <h2 id="semestres" class="text-prune">Mes semestres</h2>
        <MmiCard
            v-for="numero in SEMESTRES"
            :key="numero"
            :to="`/mmi/semestres/${numero}`"
            :title="`Semestre ${numero}`"
            :subtitle="`${UE.length} UE · 30 ECTS`"
        />
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="espaces">
        <h2 id="espaces" class="text-prune">Rester connecté·e</h2>
        <MmiCard
            v-for="espace in ESPACES"
            :key="espace.nom"
            :to="espace.url"
            :title="espace.nom"
            :subtitle="espace.url ? espace.description : `${espace.description} · lien à venir`"
        />
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="ressources">
        <h2 id="ressources" class="text-prune">Ressources</h2>
        <MmiCard to="/mmi/ressources/logiciels" title="Les logiciels pour tes cours" />
    </section>

    <section class="flex flex-col gap-3" aria-labelledby="competences">
        <h2 id="competences" class="text-prune">Les {{ UE.length }} compétences du BUT</h2>
        <MmiCard v-for="ue in UE" :key="ue.nom" :title="ue.nom" :subtitle="ue.description" />
    </section>
</template>
