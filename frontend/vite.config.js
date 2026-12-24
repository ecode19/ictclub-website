import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backendUrl = env.VITE_BACKEND_URL || 'http://127.0.0.1:8000'

  return {
    plugins: [react(), tailwindcss()],
    server: {
      // 5173 is left free for the Laravel app's own Vite dev server.
      port: 3000,
      // In development, send API calls and uploaded images to Laravel so the browser sees one origin.
      proxy: {
        '/api': { target: backendUrl, changeOrigin: true },
        '/images': { target: backendUrl, changeOrigin: true },
        // Login (docs/changes/011-react-login-page.md)
        '/auth': { target: backendUrl, changeOrigin: true },
        // Data for the React admin pages (docs/changes/015-react-admin-dashboard.md)
        '/admin-api': { target: backendUrl, changeOrigin: true },
      },
    },
  }
})
