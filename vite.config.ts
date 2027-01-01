import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
