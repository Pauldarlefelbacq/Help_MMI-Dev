<!-- Layout des 5 onglets : contenu mobile + barre de navigation + bouton SOS -->
<template>
    <main class="min-h-dvh bg-background">
        <div class="mx-auto flex w-full max-w-[402px] flex-col gap-4 px-5 pb-[140px] pt-4">
            <slot />
        </div>
        <LayoutSosButton />
        <LayoutTabBar />
    </main>
</template>
