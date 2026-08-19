import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { createHash } from 'node:crypto'

export default defineConfig(({ mode }) => {
  // The local-development owner password (VITE_ADMIN_PASSWORD in .env) is
  // NEVER inlined into the frontend. Only its SHA-256 hash is exposed, so
  // login compares hashes instead of shipping the plaintext to the browser.
  const env = loadEnv(mode, process.cwd(), '')
  const password = (env.VITE_ADMIN_PASSWORD as string | undefined) ?? ''
  const passwordHash = password
    ? createHash('sha256').update(password).digest('hex')
    : ''

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    server: {
      // Bind all interfaces so http://localhost:5173 works for IPv4 and
      // IPv6 clients alike. strictPort refuses to silently move to 5174:
      // if 5173 is ever taken, Vite errors out and says which process owns it.
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
    },
    define: {
      'import.meta.env.VITE_ADMIN_PASSWORD_HASH': JSON.stringify(passwordHash),
    },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('@supabase')) return 'supabase'
              if (id.includes('lucide-react')) return 'icons'
              if (id.includes('react-router')) return 'router'
              if (id.includes('react')) return 'react'
            }
          },
        },
      },
    },
  }
})
