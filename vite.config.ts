import { defineConfig } from 'vite'

export default defineConfig(async () => {
  // dynamically import to avoid ESM/require mismatch in some environments
  const react = (await import('@vitejs/plugin-react')).default

  return {
    plugins: [react()],
    server: { port: 5173 }
  }
})
