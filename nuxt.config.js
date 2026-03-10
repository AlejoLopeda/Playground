import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { defineNuxtConfig } from 'nuxt/config'

const currentDir = dirname(fileURLToPath(new URL('.', import.meta.url)))

export default defineNuxtConfig({
  srcDir: 'src',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  alias: {
    '@domains': resolve(currentDir, 'src/domains'),
    '@shared': resolve(currentDir, 'src/shared')
  },
  runtimeConfig: {
    supabaseUrl: process.env.NUXT_SUPABASE_URL || '',
    supabaseAnonKey: process.env.NUXT_SUPABASE_ANON_KEY || '',
    databaseUrl: process.env.NUXT_DATABASE_URL || '',
    public: {
      supabaseUrl: process.env.NUXT_SUPABASE_URL || '',
      supabaseAnonKey: process.env.NUXT_SUPABASE_ANON_KEY || ''
    }
  },
  imports: {
    dirs: ['shared/composables', 'domains/**/composables']
  },
  app: {
    head: {
      title: 'ERP Administrativo',
      bodyAttrs: { class: 'erp-app' },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@300;400;500&display=swap'
        }
      ]
    }
  },
  nitro: {
    compatibilityDate: '2026-03-09'
  },
  typescript: {
    shim: false
  }
})
