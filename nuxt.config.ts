export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2024-12-24',
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap', '@nuxtjs/robots', 'nuxt-site-config'],
  site: { url: 'https://mccoy-roofing-omaha.netlify.app', name: 'McCoy Roofing' },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'McCoy Roofing | Omaha NE Roofing, Windows, Doors, Siding & Gutters',
      meta: [
        { name: 'description', content: 'McCoy Roofing — family-owned GAF Master Elite roofing contractor in Omaha, NE. Residential & commercial roofing, windows, doors, siding, gutters. Call (402) 616-7304.' },
      ],
      link: [
        { rel: 'preload', as: 'style', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Rubik:wght@300;400;500;600&display=swap', onload: "this.onload=null;this.rel='stylesheet'" },
      ],
    },
  },
  nitro: { preset: 'netlify' },
  css: ['~/assets/css/main.css'],
  sitemap: { excludeAppSources: true },
})
