/// <reference types="vitest" />
import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import { workManagerPlugin } from '@work-manager/vite-plugin';

export default defineConfig({
  plugins: [
    solidPlugin(),
    workManagerPlugin({
      copyTo: '../../../src/assets/bundled-plugins/automations',
    }),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    transformMode: {
      web: [/\.[jt]sx?$/],
    },
  },
  resolve: {
    conditions: ['development', 'browser'],
  },
});
