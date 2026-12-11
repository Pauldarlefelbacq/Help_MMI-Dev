import tailwindcss from "@tailwindcss/vite"

// URL unique de l'API : toutes les requêtes passent par /api via le proxy Nuxt.
const apiBaseUrl = process.env.NUXT_API_BASE_URL ?? 'https://helpmmi-api.pauldarlef.fr'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // modules: ['@nuxtjs/tailwindcss'],
  modules: ['@nuxtjs/leaflet'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'] ,
  routeRules: {
    '/api/**': { proxy: `${apiBaseUrl}/api/**` },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ]
  }
})
