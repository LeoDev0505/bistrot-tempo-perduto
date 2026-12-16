import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

let copiedPublicDirectory: string | undefined;

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'exclude-icloud-placeholders',
      apply: 'build',
      configResolved(config) {
        copiedPublicDirectory = config.build.copyPublicDir ? config.publicDir : undefined;
      },
      async writeBundle({ dir }) {
        if (!dir || !copiedPublicDirectory) return;

        // Vite copies public files verbatim, including Finder's iCloud placeholders.
        const files = await readdir(copiedPublicDirectory, { recursive: true });
        await Promise.all(
          files.filter((file) => file.endsWith('.icloud')).map((file) => rm(join(dir, file), { force: true })),
        );
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
