import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set VITE_BASE in CI for GitHub project Pages (e.g. "/repo-name/").
  // Locally and with a custom domain, "/" is fine.
  base: process.env.VITE_BASE || '/',
})
