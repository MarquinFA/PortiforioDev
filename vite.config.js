import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react( )],
  base: '/PortiforioDev/', // Este deve ser o nome EXATO do seu repositório no GitHub
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'docs', // Adicione esta linha para mudar a pasta de saída para 'docs'
  },
})
