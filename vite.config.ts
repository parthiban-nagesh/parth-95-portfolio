import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import networkDiagnostics from './api/network-diagnostics.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'network-diagnostics-api',
    configureServer(server) {
      server.middlewares.use('/api/network-diagnostics', (req, res) => { void networkDiagnostics(req, res) })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/network-diagnostics', (req, res) => { void networkDiagnostics(req, res) })
    },
  }],
})
