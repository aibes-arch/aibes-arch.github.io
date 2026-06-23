import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://aibes-arch.github.io',
  base: '/',
  output: 'static',
  build: {
    format: 'directory',
  },
});
