import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // ✅ Backend Proxy (Development + Production)
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true
      },
      '/_/backend': {
        target: 'http://localhost:5001',  // Local dev
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/_\//, '/api')
      }
    }
  },
  
  // ✅ Production build (Vercel auto handle)
  define: {
    'process.env.VITE_BACKEND_URL': JSON.stringify('/_/backend')
  }
})
