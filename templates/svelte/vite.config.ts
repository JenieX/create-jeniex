import '@jeniex/inspect';
import appendPrettierIgnore from '@jeniex/vite-plugins/append-prettier-ignore';
import components from 'unplugin-vue-components/vite';
import icons from 'unplugin-icons/vite';
import iconsResolver from 'unplugin-icons/resolver';
import path from 'node:path';
import { defineConfig, type UserConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const project = path.basename(import.meta.dirname);
const userScript = path.basename(path.resolve(import.meta.dirname, '..'));

const config: UserConfig = {
  root: path.resolve(import.meta.dirname),
  tsconfig: path.resolve('.', 'tsconfig.json'),

  input: path.resolve(import.meta.dirname, 'src/main.ts'),

  build: {
    chunkSizeWarningLimit: Infinity,

    sourcemap: true,
    minify: project.includes('template') ? 'terser' : false,

    outDir: '../dist',
    emptyOutDir: false,

    assetsInlineLimit: Infinity,

    rolldownOptions: {
      watch: { buildDelay: 100 },

      output: {
        format: 'iife',
        entryFileNames: `${project}.js`,
        sourcemapBaseUrl: `http://localhost:1017/serve/${userScript}`,
      },
    },
  },

  // define: {
  // Does make the bundle larger, but didn't find anything that is new me.
  // 'process.env.NODE_ENV': '"development"',
  // },

  plugins: [
    svelte(),
    // components({ resolvers: [iconsResolver()] }),
    icons({ compiler: 'svelte' }),
  ],
};

if (project.includes('template')) {
  config.plugins!.push(appendPrettierIgnore());
}

export default defineConfig(config);

export { config };
