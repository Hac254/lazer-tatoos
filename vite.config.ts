import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    host: true,
    allowedHosts: [
      'sb-334ik4xjt8yi.vercel.run'
    ]
  },
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 1600
  }
});
