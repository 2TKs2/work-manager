import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import { workManagerPlugin } from '@work-manager/vite-plugin';

export default defineConfig({
  base: './',
  plugins: [solidPlugin(), workManagerPlugin()],
});
