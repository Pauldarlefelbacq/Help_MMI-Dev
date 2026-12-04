<!-- Layout du back-office web (secrétariat et scolarité) : menu latéral + contenu -->
<script setup lang="ts">
const { data: pending } = await useAdminPending()
</script>

<template>
    <div class="flex h-dvh bg-background">
        <AdminSidebar :pending-count="pending.total" />
        <main class="flex-1 overflow-y-auto">
            <div class="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-8 py-8">
                <slot />
            </div>
        </main>
    </div>
</template>
