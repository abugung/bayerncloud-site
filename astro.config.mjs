import { defineConfig, passthroughImageService } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import autoprefixer from 'autoprefixer';
import nodejs from '@astrojs/node';

import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';

// https://astro.build/config
export default defineConfig({
  site: import.meta.env.VITE_APP_BASE_URL,
  trailingSlash: 'ignore',
  // Astro 7 changed the default to 'jsx', which drops the whitespace between
  // inline elements on separate lines ("Kontakt Datenschutz" becomes
  // "KontaktDatenschutz"). Keep the Astro 6 behaviour.
  compressHTML: true,
  output: 'server',
  adapter: nodejs({
    mode: "middleware",
  }),
  // Astro enables an Origin-vs-`site` CSRF check by default for POST/PUT/etc.
  // We rely on Cloudflare Turnstile + honeypot + rate-limiting on the contact
  // endpoint instead, and the built-in check breaks when the production
  // `site` (baked from VITE_APP_BASE_URL at build time) doesn't exactly match
  // the request Origin (port, scheme, www, trailing slash etc.).
  security: {
    checkOrigin: false,
  },
  server: {
    host: true,
    port: Number(import.meta.env.VITE_APP_PUBLIC_PORT || 3000),
  },
  integrations: [
    react({ include: ['**/components/**', '**/providers/**'] }),
    mdx(),
    sitemap({
      filter: (page) => {
        return (
          page !== 'https://bayerncloud.digital/misc/'
        );
      },
      customPages: []
    }),
    robotsTxt({
      sitemap: ['https://bayerncloud.digital/sitemap-index.xml'],
      host: 'bayerncloud.digital',
      policy: [
        {
          userAgent: '*',
          allow: '/'
        }
      ]
    })
  ],
  image: {
    service: passthroughImageService(),
  },
  vite: {
    plugins: [tailwindcss()],
    css: {
      postcss: {
        plugins: [autoprefixer],
      },
      scss: {
        api: 'modern-compiler',
      },
    },
    server: {
      watch: {
        ignored: ["**/.pnpm-store/**"],
      },
    },
    ssr: {
      external: ['node-fetch'],
    },
    optimizeDeps: {
      include: ['@iconify/react'],
    },
  },
  redirects: {
    '/howtos': '/docs/anleitungen',
    '/daten-liefern/datenpflege/datenqualitaet': '/daten-liefern/datenpflege/datenqualitaet-fuer-bct',
    '/daten-liefern/anbindung-von-systemen': '/ueber-bct/anbindung-von-systemen',
    '/ueber-bct/daten-in-bct/was-ist-ein-datensatz': '/daten-in-bct/datensatz',
    '/ueber-bct/daten-in-bct/datenqualitaetskriterien': '/daten-in-bct/datenqualitaetskriterien',
    '/widgets': '/daten-nutzen/widgets',
  }
});
