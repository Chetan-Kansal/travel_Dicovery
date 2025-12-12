import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5180, // Custom port to avoid conflicts
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
});