// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // The islands are written against React's API (imports from 'react'), and
  // Preact's compat layer runs them: the same components on a ~4 KB runtime
  // instead of React DOM's ~60 KB.
  integrations: [preact({ compat: true }), mdx()],
  // Fetch a page as soon as a link to it is hovered or focused, so clicking it
  // (and the page transition) feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
});
