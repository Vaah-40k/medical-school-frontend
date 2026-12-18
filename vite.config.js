import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/medical-school/',  // ключевое: должно точно совпадать с именем репозитория GitHub, слэши с обеих сторон
})