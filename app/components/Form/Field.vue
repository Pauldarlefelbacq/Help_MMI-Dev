<script setup lang="ts">
interface Props {
    label: string
    name: string
    type?: 'text' | 'email' | 'password'
    /** Chemin d'une icône décorative à gauche */
    icon?: string
    placeholder?: string
    autocomplete?: string
    required?: boolean
    error?: string
    /** Texte d'aide sous le champ (masqué si une erreur est affichée) */
    hint?: string
}
const props = withDefaults(defineProps<Props>(), {
    type: 'text',
    required: false,
})

const model = defineModel<string>({ default: '' })

const id = useId()
const showPassword = ref(false)
const inputType = computed(() =>
    props.type === 'password' && showPassword.value ? 'text' : props.type,
)
const describedBy = computed(() => {
    if (props.error) return `${id}-error`
    if (props.hint) return `${id}-hint`
    return undefined
})
</script>

<template>
    <div class="flex w-full flex-col gap-1">
        <div
            class="group flex w-full items-center gap-[10px] rounded-m border bg-white px-4 py-3 transition-colors focus-within:border-violet focus-within:outline focus-within:outline-violet"
            :class="error ? 'border-corail-strong outline outline-corail-strong' : 'border-gris-300'"
        >
            <img v-if="icon" :src="icon" alt="" class="size-5 shrink-0">

            <div class="flex min-w-0 flex-1 flex-col gap-[2px]">
                <label
                    :for="id"
                    class="text-xs font-medium group-focus-within:text-violet"
                    :class="error ? 'text-corail-strong' : 'text-gris-600'"
                >
                    {{ label }}<span v-if="required" aria-hidden="true"> *</span>
                </label>
                <input
                    :id="id"
                    v-model="model"
                    :name="name"
                    :type="inputType"
                    :placeholder="placeholder"
                    :autocomplete="autocomplete"
                    :required="required"
                    :aria-invalid="error ? true : undefined"
                    :aria-describedby="describedBy"
                    class="w-full bg-transparent text-[0.938rem] leading-5 text-prune outline-none placeholder:text-gris-600/60"
                >
            </div>

            <button
                v-if="type === 'password'"
                type="button"
                class="flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-s focus-visible:outline-2 focus-visible:outline-violet"
                :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
                :aria-pressed="showPassword"
                :aria-controls="id"
                @click="showPassword = !showPassword"
            >
                <img src="/icons/afficher.svg" alt="" class="size-[22px]" :class="{ 'opacity-50': showPassword }">
            </button>
        </div>

        <p v-if="error" :id="`${id}-error`" class="body text-corail-strong">{{ error }}</p>
        <p v-else-if="hint" :id="`${id}-hint`" class="body text-gris-600">{{ hint }}</p>
    </div>
</template>
