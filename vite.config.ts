import { defineConfig } from 'vite';

// Relative base so the build works on itch.io, CrazyGames and any sub-path host.
export default defineConfig({
  base: './',
    server: { host: '0.0.0.0', port: 3000, hmr: process.env.DISABLE_HMR !== 'true', watch: process.env.DISABLE_HMR === 'true' ? null : {} },
      preview: { host: '0.0.0.0', port: 3000 }
      })