import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages sirve el sitio en /<repositorio>/.
  base: '/invitacion-comunion-sarah/',
  server: { port: 5173 },
});
