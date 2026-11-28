import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages sirve el sitio en /<repositorio>/; Vercel lo sirve en la raíz.
  base: process.env.SITE_BASE || (process.env.VERCEL ? '/' : '/invitacion-comunion-sarah/'),
  server: { port: 5173 },
});
