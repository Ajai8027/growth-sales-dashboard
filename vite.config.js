import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
  const offline = mode === 'offline';

  return {
    base: offline ? './' : '/',
    server: {
      open: '/app.html',
    },
    build: {
      outDir: offline ? 'dist-offline' : 'dist',
      emptyOutDir: true,
      ...(offline
        ? {
            assetsInlineLimit: 100_000_000,
            cssCodeSplit: false,
            modulePreload: false,
          }
        : {}),
      rollupOptions: {
        input: 'app.html',
        ...(offline
          ? {
              output: {
                format: 'iife',
                inlineDynamicImports: true,
                entryFileNames: 'assets/[name]-[hash].js',
                chunkFileNames: 'assets/[name]-[hash].js',
                assetFileNames: 'assets/[name]-[hash][extname]',
              },
            }
          : {}),
      },
    },
  };
});
