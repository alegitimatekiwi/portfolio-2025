import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import editMode from './tools/edit-mode.js'

// https://vite.dev/config/
export default defineConfig({
  // editMode only runs in the local preview, never in the published site
  plugins: [react(), editMode()],
})
