<script setup lang="ts">
interface Props {
    password: string
}
const props = defineProps<Props>()

// Une barre par critère rempli.
const checks = computed(() => [
    props.password.length >= 8,
    /\d/.test(props.password),
    /[A-Z]/.test(props.password),
    /[^A-Za-z0-9]/.test(props.password),
])
const score = computed(() => checks.value.filter(Boolean).length)
const isValid = computed(() => checks.value[0] && checks.value[1])

const message = computed(() => {
    if (isValid.value) {
        return score.value === 4 ? 'Mot de passe très solide ✓' : 'Mot de passe solide · 8 caractères, 1 chiffre ✓'
    }
    return 'Au moins 8 caractères dont 1 chiffre'
})
</script>

<template>
    <div v-if="password" class="flex w-full flex-col gap-[6px]" aria-live="polite">
        <div class="flex gap-1" aria-hidden="true">
            <span
                v-for="bar in 4"
                :key="bar"
                class="h-[5px] flex-1 rounded-full"
                :class="bar <= score ? (isValid ? 'bg-mint-strong' : 'bg-yellow-strong') : 'bg-gris-300'"
            />
        </div>
        <p class="body" :class="isValid ? 'text-mint-strong' : 'text-yellow-strong'">{{ message }}</p>
    </div>
</template>
