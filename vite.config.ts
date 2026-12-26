import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/zustand-bookmark-manager"
})

// why tailwind here: tracks classes used
// converts classes to regular css
// helps with HMR with tailwind classes
// strips and minifies css bundle
