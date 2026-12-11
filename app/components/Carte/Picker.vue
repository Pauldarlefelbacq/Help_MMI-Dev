<script setup lang="ts">
/**
 * Sélecteur de position réutilisable (back-office) :
 * clic sur la carte = place le pin · glisser le pin = ajuste · « Ma position » = géolocalisation.
 * <CartePicker v-model="position" />  (position : { lat, lng } | null)
 * Les champs latitude / longitude à côté restent l'alternative au clavier.
 */
interface Position {
    lat: number
    lng: number
}
interface Props {
    label?: string
    /** Centre affiché quand aucune position n'est encore choisie */
    defaultCenter?: [number, number]
    zoom?: number
}
const props = withDefaults(defineProps<Props>(), {
    label: 'Choisir la position sur la carte',
    defaultCenter: () => [47.5103, 6.8005], // Montbéliard
    zoom: 16,
})

const model = defineModel<Position | null>({ default: null })
const preferences = usePreferences()

const centre = ref<[number, number]>(model.value ? [model.value.lat, model.value.lng] : props.defaultCenter)
// Saisie dans les champs : la carte suit la position
watch(model, (p) => { if (p) centre.value = [p.lat, p.lng] })

// 6 décimales ≈ 10 cm : largement suffisant pour un bureau
const arrondi = (n: number) => Math.round(n * 1e6) / 1e6
function placer(lat: number, lng: number) {
    model.value = { lat: arrondi(lat), lng: arrondi(lng) }
}

function onMapClick(event: { latlng: { lat: number, lng: number } }) {
    placer(event.latlng.lat, event.latlng.lng)
}
// vue-leaflet émet « update:lat-lng » quand le pin est déplacé (il ne transmet pas « dragend »)
function onMarkerMove(latlng: { lat: number, lng: number }) {
    const p = model.value
    // Marqueur masqué (pas de position) ou position inchangée : rien à faire
    if (!p || (arrondi(latlng.lat) === p.lat && arrondi(latlng.lng) === p.lng)) return
    placer(latlng.lat, latlng.lng)
}

const geoMessage = ref('')
const locating = ref(false)
function maPosition() {
    geoMessage.value = ''
    if (!('geolocation' in navigator)) {
        geoMessage.value = 'La géolocalisation n’est pas disponible sur cet appareil.'
        return
    }
    locating.value = true
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            placer(pos.coords.latitude, pos.coords.longitude)
            locating.value = false
        },
        () => {
            geoMessage.value = 'Position refusée ou introuvable : cliquez plutôt sur la carte.'
            locating.value = false
        },
        { enableHighAccuracy: true, timeout: 10000 },
    )
}

const PIN = { url: '/icons/pin.svg', size: [46, 46] as [number, number], anchor: [23, 23] as [number, number] }
</script>

<template>
    <div class="flex flex-col gap-2">
        <div class="relative h-[240px] w-full overflow-hidden rounded-l bg-mint-weak" role="region" :aria-label="label">
            <ClientOnly>
                <LMap
                    class="h-full w-full cursor-crosshair"
                    :center="centre"
                    :zoom="zoom"
                    :use-global-leaflet="false"
                    :options="{ zoomAnimation: !preferences.reduireAnimations, fadeAnimation: !preferences.reduireAnimations, scrollWheelZoom: false }"
                    @click="onMapClick"
                >
                    <LTileLayer
                        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
                        layer-type="base"
                        name="Plan"
                        :max-zoom="19"
                    />
                    <!-- Toujours monté : vue-leaflet ne retire pas un marqueur supprimé par v-if, on joue sur « visible » -->
                    <LMarker
                        :lat-lng="model ? [model.lat, model.lng] : centre"
                        :visible="!!model"
                        :draggable="!!model"
                        :options="{ alt: 'Position choisie (déplaçable)', title: 'Glissez pour ajuster la position' }"
                        @update:lat-lng="onMarkerMove"
                    >
                        <LIcon :icon-url="PIN.url" :icon-size="PIN.size" :icon-anchor="PIN.anchor" />
                    </LMarker>
                </LMap>
                <template #fallback>
                    <div class="h-full w-full animate-pulse bg-mint-weak" />
                </template>
            </ClientOnly>
        </div>

        <p class="body text-gris-600" aria-live="polite">
            <template v-if="model">Position : {{ model.lat }}, {{ model.lng }} · glissez le pin pour ajuster.</template>
            <template v-else>Cliquez sur la carte pour placer le pin.</template>
        </p>

        <div class="flex flex-wrap gap-4">
            <button type="button" class="body cursor-pointer font-semibold text-violet hover:underline disabled:opacity-60" :disabled="locating" @click="maPosition">
                {{ locating ? 'Localisation…' : 'Utiliser ma position' }}
            </button>
            <button v-if="model" type="button" class="body cursor-pointer font-semibold text-corail-strong hover:underline" @click="model = null">
                Retirer la position
            </button>
        </div>
        <p v-if="geoMessage" class="body text-corail-strong" role="alert">{{ geoMessage }}</p>
    </div>
</template>
