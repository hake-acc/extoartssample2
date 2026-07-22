import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// PORT and BASE_PATH are required in Replit but optional in other environments (e.g. Vercel)
const rawPort = process.env.PORT;
const port = rawPort ? Number(rawPort) : undefined;
const basePath = process.env.BASE_PATH ?? '/';

const isReplit = process.env.REPL_ID !== undefined;

export default defineConfig(async () => {
  const plugins = [
    react(),
    tailwindcss(),
  ];

  // Only load Replit-specific plugins in the Replit environment
  if (isReplit) {
    const { default: runtimeErrorOverlay } = await import('@replit/vite-plugin-runtime-error-modal');
    plugins.push(runtimeErrorOverlay());

    if (process.env.NODE_ENV !== 'production') {
      const { cartographer } = await import('@replit/vite-plugin-cartographer');
      plugins.push(cartographer({ root: path.resolve(import.meta.dirname, '..') }));

      const { devBanner } = await import('@replit/vite-plugin-dev-banner');
      plugins.push(devBanner());
    }
  }

  return {
    base: basePath,
    plugins,
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, 'src'),
        '@assets': path.resolve(import.meta.dirname, '..', '..', 'attached_assets'),
      },
      dedupe: ['react', 'react-dom'],
    },
    root: path.resolve(import.meta.dirname),
    build: {
      // On Vercel, output directly to the repo-root public/ so vercel.json
      // outputDirectory: "public" resolves correctly. On Replit, use the
      // standard dist/public path that artifact.toml's publicDir references.
      outDir: process.env.VERCEL
        ? path.resolve(import.meta.dirname, '..', '..', 'public')
        : path.resolve(import.meta.dirname, 'dist/public'),
      emptyOutDir: true,
    },
    ...(port ? {
      server: {
        port,
        strictPort: true,
        host: '0.0.0.0',
        allowedHosts: true,
        fs: { strict: true },
      },
      preview: {
        port,
        host: '0.0.0.0',
        allowedHosts: true,
      },
    } : {}),
  };
});
