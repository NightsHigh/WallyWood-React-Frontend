import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    proxy: {
      // Proxy API routes to backend - keeps same origin, avoids CSP issues
      '/auth': { target: 'http://localhost:3000', changeOrigin: true },
      '/posters': { target: 'http://localhost:3000', changeOrigin: true },
      '/genre': { target: 'http://localhost:3000', changeOrigin: true },
      '/cart': { target: 'http://localhost:3000', changeOrigin: true },
      // POST /login for form auth; bypass GET so SPA /login page loads
      '/login': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        bypass: (req) => (req.method === 'GET' ? '/index.html' : undefined),
      },
    },
    headers: {
      'Content-Security-Policy': "default-src 'self'; img-src 'self' data: http: https:; connect-src 'self' http://localhost:* https: ws:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';",
    },
  },
})