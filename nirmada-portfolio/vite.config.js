import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Node cannot import the react-icons/fa folder directly, so bundle it for pre-rendering.
  ssr: { noExternal: ['react-icons'] },
})
