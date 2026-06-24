import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          vagas: path.resolve(__dirname, 'vagas.html'),
          vaga: path.resolve(__dirname, 'vaga.html'),
          blog: path.resolve(__dirname, 'blog.html'),
          post: path.resolve(__dirname, 'post.html'),
          admin: path.resolve(__dirname, 'admin.html'),
          sobre: path.resolve(__dirname, 'sobre.html'),
          contato: path.resolve(__dirname, 'contato.html'),
          politicas: path.resolve(__dirname, 'politicas.html'),
          termos: path.resolve(__dirname, 'termos.html')
        }
      }
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
