import { defineConfig } from 'vite';

export default defineConfig({
  base: './',

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    chunkSizeWarningLimit: 1500,
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [
            {
              name: 'phaser',
              test: /node_modules[\\/]phaser[\\/]/,
            },
          ],
        },
      },
    },
  },
});
