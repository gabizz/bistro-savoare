import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configurația standard Vite pentru React.
// Pluginul @vitejs/plugin-react oferă Fast Refresh (HMR) și suport JSX.
export default defineConfig({
  plugins: [react()],
});
