import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' faz os caminhos funcionarem no GitHub Pages
export default defineConfig({ base: './', plugins: [react()] });
