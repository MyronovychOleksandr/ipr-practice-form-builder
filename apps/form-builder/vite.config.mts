/// <reference types='vitest' />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'
import path from 'path';

const alias = {
  '@ipr-practice/firebase': path.resolve(__dirname, '../../libs/firebase/src'),
  '@ipr-practice/stores': path.resolve(__dirname, '../../libs/stores/src'),
  '@ipr-practice/repositories': path.resolve(__dirname, '../../libs/repositories/src'),
  '@ipr-practice/shared-ui': path.resolve(__dirname, '../../libs/shared/ui'),
  '@ipr-practice/builder-form-editor': path.resolve(__dirname, '../../libs/shared/ui/builder-form-editor/src'),
  '@ipr-practice/builder-form-renderer': path.resolve(__dirname, '../../libs/shared/ui/builder-form-renderer/src'),
  '@ipr-practice/builder-field-renderer': path.resolve(__dirname, '../../libs/shared/ui/builder-field-renderer/src'),
  '@ipr-practice/builder-text-field': path.resolve(__dirname, '../../libs/shared/ui/builder-text-field/src'),
  '@ipr-practice/builder-options-field': path.resolve(__dirname, '../../libs/shared/ui/builder-options-field/src'),
  '@ipr-practice/form-field-renderer': path.resolve(__dirname, '../../libs/shared/ui/form-field-renderer/src'),
  '@ipr-practice/validation': path.resolve(__dirname, '../../libs/validation/src'),
};

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/form-builder',
  server:{
    port: 4200,
    host: 'localhost',
  },
  preview:{
    port: 4300,
    host: 'localhost',
  },
  plugins: [
    vue(),
    tailwindcss(),
    tsconfigPaths({
      projects: ['../../tsconfig.base.json'], // <- змінено
      root: '/app', // <- Docker root
      ignoreConfigErrors: true
    })
  ],
  resolve: { alias },
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
}));
