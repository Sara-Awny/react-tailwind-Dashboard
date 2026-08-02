import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // أضفنا إضافة التيلويند هنا عشان فيت يشوفها ويربطها بالـ CSS
  ],
})