import '@jeniex/inspect';
import appendPrettierIgnore from '@jeniex/vite-plugins/append-prettier-ignore';
import components from 'unplugin-vue-components/vite';
import icons from 'unplugin-icons/vite';
import iconsResolver from 'unplugin-icons/resolver';
import path from 'node:path';
import raw from 'unplugin-raw/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type UserConfig } from 'vite';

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

        // sourcemapPathTransform: (relativeSourcePath) => {
        //   const sourcePath = relativeSourcePath.replaceAll('/', '\\');

        //   // if (sourcePath.startsWith('node_modules\\')) {
        //   //   return `..\\..\\${sourcePath}`;
        //   // }

        //   // console.log({ relativeSourcePath });
        //   // console.log('\n');

        //   return relativeSourcePath.replace(
        //     `..\\${project}`,
        //     `..\\..\\${project}`,
        //   );
        //   // .replace('src', '');
        // },
      },
    },
  },

  // To enable Vue DevTools
  define: {
    // 'process.env.NODE_ENV': '"development"', // development | production
    __VUE_OPTIONS_API__: 'false',
    __VUE_PROD_DEVTOOLS__: 'true',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },

  plugins: [
    raw(),
    vue(),
    components({ resolvers: [iconsResolver()] }),
    icons({ compiler: 'vue3' }),
  ],
};

if (project.includes('template')) {
  config.plugins!.push(appendPrettierIgnore());
}

export default defineConfig(config);

export { config };
