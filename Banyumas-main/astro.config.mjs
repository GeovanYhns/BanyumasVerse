import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  redirects: { '/itinerary': '/jelajah' },
  vite: {
    plugins: [tailwindcss()],
  },
});
