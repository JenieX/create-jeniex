import { defineConfig } from 'tsdown';

const config = defineConfig({
  entry: ['src/index.ts'],

  outExtensions() {
    return {
      js: '.js',
      dts: '.d.ts',
    };
  },

  deps: {
    neverBundle: true,
  },
});

export default config;
