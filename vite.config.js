import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/* base для GitHub Pages: по умолчанию проект публикуется под именем
   репозитория nevskaya-zastava; в CI можно переопределить через VITE_BASE. */
const base = process.env.VITE_BASE || '/nevskaya-zastava/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
