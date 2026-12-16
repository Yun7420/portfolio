import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 다른 페이지·shared 는 '@/…' 로, 같은 폴더 안은 상대 경로로
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
