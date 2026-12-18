import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Chemins relatifs : fonctionne sur GitHub Pages quel que soit le nom du dépôt
  base: './',
});
