import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,      // This forces the app to always use 5173
    strictPort: true // This tells Vite: "If 5173 is busy, DON'T switch. Just wait."
  }
})