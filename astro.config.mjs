import { defineConfig } from 'astro/config';

// https://astro.build/config
// Tailwind v4 via PostCSS (postcss.config.mjs). El plugin @tailwindcss/vite
// es incompatible con el resolver rolldown-vite de Astro 6.
export default defineConfig({
  output: 'static',
});
