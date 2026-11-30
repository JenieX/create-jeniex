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
    onlyBundle: false as const,
  },
});

export default config;
