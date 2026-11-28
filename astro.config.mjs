import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isProjectSite = repoName !== '' && !repoName.endsWith('.github.io');

// Repositorio actual: Rootsware-cl/rootsware-cl.github.io → la base es "/".
// En un repo de proyecto, BASE_PATH se calcula en el workflow de GitHub Pages.
const base = process.env.BASE_PATH || (isProjectSite ? `/${repoName}` : '/');

export default defineConfig({
  site: process.env.SITE_URL || 'https://rootsware-cl.github.io',
  base,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
