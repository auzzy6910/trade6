import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  
  server: {
    // In development, proxy /api to Express server
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Express server
        changeOrigin: true,
        secure: false
      }
    }
  },
  
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
