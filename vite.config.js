import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
  const offline = mode === 'offline';

  return {
    base: offline ? './' : '/',
    build: offline
      ? {
          outDir: 'dist-offline',
          emptyOutDir: true,
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          modulePreload: false,
          rollupOptions: {
            output: {
              format: 'iife',
              inlineDynamicImports: true,
              entryFileNames: 'assets/[name]-[hash].js',
              chunkFileNames: 'assets/[name]-[hash].js',
              assetFileNames: 'assets/[name]-[hash][extname]',
            },
          },
        }
      : {},
  };
});
