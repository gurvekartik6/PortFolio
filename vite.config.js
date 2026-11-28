import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createAdminHandler } from './api/admin.js'

function localAdminApi(env) {
  const handleAdminRequest = createAdminHandler(env)
  return {
    name: 'local-admin-api',
    configureServer(server) {
      server.middlewares.use('/api/admin', (request, response, next) => {
        if (request.method !== 'POST') {
          handleAdminRequest(request, response)
          return
        }

        const chunks = []
        request.on('data', (chunk) => chunks.push(chunk))
        request.on('end', () => {
          try {
            request.body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
            handleAdminRequest(request, response)
          } catch {
            response.statusCode = 400
            response.end(JSON.stringify({ error: 'Invalid request body.' }))
          }
        })
        request.on('error', next)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localAdminApi(loadEnv(mode, process.cwd(), ''))],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('three') || id.includes('@react-three')) return 'three'
          if (id.includes('framer-motion')) return 'motion'
        },
      },
    },
  },
}))
