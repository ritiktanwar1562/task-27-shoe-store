import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/task-27-shoe-store/',
  plugins: [react()],
})