<script setup lang="ts">
import type { CartePoint } from '~/utils/carte'

/**
 * Carte réutilisable (Nuxt Leaflet) avec le pin HelpMMI.
 * <CarteMap :points="[{ id: 1, lat: 47.51, lng: 6.80, label: 'Scolarité' }]" />
 * - 1 point : la carte est centrée dessus ; plusieurs points : la vue les englobe tous.
 * - Un point avec `to` ouvre cette page au clic sur son pin.
 * Type des points : CartePoint (app/utils/carte.ts).
 */
interface Props {
    points: CartePoint[]
    /** Zoom quand il n'y a qu'un point */
    zoom?: number
    /** Affiche le nom de chaque point sous son pin, comme dans la maquette */
    showLabels?: boolean
    /** Texte accessible décrivant la carte */
    label?: string
}
const props = withDefaults(defineProps<Props>(), { zoom: 16, showLabels: false, label: 'Carte' })
const emit = defineEmits<{ select: [point: CartePoint] }>()

const preferences = usePreferences()

// Seuls les points aux coordonnées valides sont affichés.
const valides = computed(() => props.points.filter(p =>
    Number.isFinite(p.lat) && Number.isFinite(p.lng) && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180,
))
const centre = computed<[number, number]>(() => valides.value[0] ? [valides.value[0].lat, valides.value[0].lng] : [47.5, 6.8])
const limites = computed(() => valides.value.length > 1
    ? valides.value.map(p => [p.lat, p.lng] as [number, number])
    : undefined)

// Pin HelpMMI (46 × 46, rond : ancré en son centre)
const PIN = { url: '/icons/pin.svg', size: [46, 46] as [number, number], anchor: [23, 23] as [number, number] }

function onSelect(point: CartePoint) {
    emit('select', point)
    if (point.to) navigateTo(point.to)
}
</script>

<template>
    <div class="relative w-full overflow-hidden rounded-l bg-mint-weak" role="region" :aria-label="label">
        <ClientOnly>
            <LMap
                v-if="valides.length"
                class="carte-map h-full min-h-[170px] w-full"
                :center="centre"
                :zoom="zoom"
                :bounds="limites"
                :use-global-leaflet="false"
                :options="{ zoomAnimation: !preferences.reduireAnimations, fadeAnimation: !preferences.reduireAnimations, scrollWheelZoom: false }"
            >
                <!-- Fond OpenStreetMap (gratuit, sans clé ; la mention des contributeurs est obligatoire) -->
                <LTileLayer
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
                    layer-type="base"
                    name="Plan"
                    :max-zoom="19"
                />
                <LMarker
                    v-for="point in valides"
                    :key="point.id"
                    :lat-lng="[point.lat, point.lng]"
                    :title="point.label"
                    @click="onSelect(point)"
                >
                    <LIcon :icon-url="PIN.url" :icon-size="PIN.size" :icon-anchor="PIN.anchor" />
                    <LTooltip
                        v-if="showLabels && point.label"
                        :options="{ permanent: true, direction: 'bottom', offset: [0, 18], className: 'carte-label' }"
                    >
                        {{ point.label }}
                    </LTooltip>
                </LMarker>
            </LMap>
            <template #fallback>
                <div class="h-full min-h-[170px] w-full animate-pulse bg-mint-weak" />
            </template>
        </ClientOnly>

        <div v-if="!valides.length" class="flex h-full min-h-[170px] flex-col items-center justify-center gap-2 p-4 text-center">
            <img src="/icons/pin.svg" alt="" class="size-[46px] opacity-60">
            <p class="body text-gris-600">Position pas encore renseignée sur la carte.</p>
        </div>
    </div>
</template>

<style>
/* Étiquette sous le pin, comme dans la maquette (pastille blanche) */
.leaflet-tooltip.carte-label {
    border: none;
    border-radius: 999px;
    padding: 5px 10px;
    font-family: var(--font-lexand);
    font-size: 0.6875rem;
    font-weight: 600;
    color: var(--color-prune);
    background: var(--color-white);
    box-shadow: 0 4px 16px rgba(48, 36, 65, 0.06);
}
.leaflet-tooltip.carte-label::before {
    display: none;
}
.carte-map .leaflet-control-attribution {
    font-size: 0.6rem;
}
</style>
