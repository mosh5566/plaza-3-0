import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// בפיתוח: שרת Vite (5173) מעביר בקשות API/uploads/socket אל שרת ה-Node (3000)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
      '/uploads': 'http://localhost:3000',
      '/socket.io': { target: 'http://localhost:3000', ws: true },
    },
  },
  build: { outDir: 'dist', chunkSizeWarningLimit: 1200 },
})
