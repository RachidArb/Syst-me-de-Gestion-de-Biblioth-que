import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuration du bundler Vite : plugin React et port de développement 3000
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
})
