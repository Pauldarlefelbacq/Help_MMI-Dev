<script setup lang="ts">
interface Props {
    label: string
    type?: 'text' | 'email' | 'url' | 'number' | 'search'
    /** Zone de texte multiligne */
    textarea?: boolean
    rows?: number
    placeholder?: string
    required?: boolean
    error?: string
    hint?: string
    autocomplete?: string
}
const props = withDefaults(defineProps<Props>(), { type: 'text', textarea: false, rows: 4 })

const model = defineModel<string | number | null>()
const id = useId()
const describedBy = computed(() => props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined)
const fieldClass = computed(() => [
    'w-full rounded-m border bg-white px-4 py-3 text-[0.938rem] leading-5 text-prune outline-none transition-colors placeholder:text-gris-600/60 focus:border-violet focus:outline focus:outline-violet',
    props.error ? 'border-corail-strong' : 'border-gris-300',
])
</script>

<template>
    <div class="flex w-full flex-col gap-[6px]">
        <label :for="id" class="text-xs font-medium text-gris-600">
            {{ label }}<span v-if="required" aria-hidden="true"> *</span>
        </label>
        <textarea
            v-if="textarea"
            :id="id"
            v-model="model"
            :rows="rows"
            :placeholder="placeholder"
            :required="required"
            :aria-invalid="error ? true : undefined"
            :aria-describedby="describedBy"
            :class="fieldClass"
            class="resize-y"
        />
        <input
            v-else
            :id="id"
            v-model="model"
            :type="type"
            :placeholder="placeholder"
            :required="required"
            :autocomplete="autocomplete"
            :aria-invalid="error ? true : undefined"
            :aria-describedby="describedBy"
            :class="fieldClass"
        >
        <p v-if="error" :id="`${id}-error`" class="body text-corail-strong">{{ error }}</p>
        <p v-else-if="hint" :id="`${id}-hint`" class="body text-gris-600">{{ hint }}</p>
    </div>
</template>
