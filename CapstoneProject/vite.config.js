import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for React development
export default defineConfig({
  plugins: [react()],
  root: '.',
  server: {
    port: 5173
  },
  // Ensure esbuild parses JSX syntax contained in .js files in this demo.
  esbuild: {
    loader: 'jsx',
    // map .js files to JSX loader
    // Note: this helps when legacy files use .js extension with JSX.
    jsx: true
  }
});
