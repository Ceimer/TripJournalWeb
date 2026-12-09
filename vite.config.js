import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages sirve el sitio en https://<usuario>.github.io/TripJournalWeb/
// Si algún día se usa un dominio propio, cambiar base a '/'.
export default defineConfig({
  base: '/TripJournalWeb/',
  plugins: [react(), tailwindcss()],
})
