import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import remarkWikiLink from 'remark-wiki-link';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://example.com',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [
      [
        remarkWikiLink, 
        { 
          pageResolver: (name) => [name.replace(/ /g, '-').toLowerCase()],
          hrefTemplate: (permalink) => `/lab/${permalink}`,
          wikiLinkClassName: 'text-accent font-medium hover:underline border-b border-accent/30 hover:border-transparent transition-all',
        }
      ]
    ]
  }
});