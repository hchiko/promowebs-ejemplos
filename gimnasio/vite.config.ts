import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { business, seo, hours } from './src/content.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Inyecta título, descripción y datos estructurados (LocalBusiness) desde src/content.ts.
function seoFromContent(): Plugin {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: business.name,
    description: seo.description,
    url: business.url,
    telephone: '+' + business.whatsapp,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address,
      addressLocality: business.locality,
      addressRegion: business.region,
      addressCountry: 'CL',
    },
    openingHoursSpecification: hours.days.map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dayNames[d.day],
      opens: d.open,
      closes: d.close,
    })),
  }
  const vars: Record<string, string> = {
    TITLE: esc(seo.title),
    DESCRIPTION: esc(seo.description),
    JSON_LD: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }
  return {
    name: 'seo-from-content',
    transformIndexHtml: (html) => html.replace(/__(\w+)__/g, (m, k: string) => vars[k] ?? m),
  }
}

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss(), seoFromContent()],
  // three.js (la mancuerna) va en su propio archivo y se carga después de la página.
  build: { chunkSizeWarningLimit: 700 },
})
