
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react( )],
  base: '/PortiforioDev/', // Certifique-se de que este é o nome do seu repositório no GitHub
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
