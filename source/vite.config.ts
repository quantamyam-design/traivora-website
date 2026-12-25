import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom')) return 'react-dom'
          if (id.includes('node_modules/react-router')) return 'router'
          if (id.includes('node_modules/react')) return 'react'
          if (id.includes('/src/data/')) return 'data'
          if (id.includes('/src/pages/Contact')) return 'page-contact'
          if (id.includes('/src/pages/')) return 'pages'
          if (id.includes('/src/components/')) return 'components'
        },
      },
    },
  },
})
