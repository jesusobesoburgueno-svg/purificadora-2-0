import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Configuramos el alias raíz y subcarpetas importantes
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/lib': path.resolve(__dirname, './src/lib'),
    },
  },
  // Agregamos esto para ayudar a Rollup a entender los imports
  build: {
    commonjsOptions: {
      include: [/node_modules/],
    },
  },
})
