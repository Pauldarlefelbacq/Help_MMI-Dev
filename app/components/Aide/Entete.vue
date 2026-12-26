<script setup lang="ts">
/** En-tête à la marque de l'application, pour une fiche consultée hors de l'app. */
defineProps<{ nom: string, organisme: string }>()
</script>

<template>
    <div class="flex w-full flex-col gap-3 rounded-l bg-violet p-4 text-white">
        <p class="flex items-center gap-2 font-semibold">
            <span class="flex size-8 items-center justify-center rounded-m bg-white">
                <img src="/icons/logo-symbole.svg" alt="" class="size-5">
            </span>
            HelpMMI
        </p>
        <div>
            <h1>{{ nom }}</h1>
            <p class="body text-violet-100">{{ organisme }}</p>
        </div>
    </div>
</template>
