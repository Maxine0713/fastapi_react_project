
import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'

import react from '@vitejs/plugin-react'
import eslint from 'vite-plugin-eslint'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
// 這裡是 Vite 的主要設定檔
// 更多設定說明可參考官方文件：https://vitejs.dev/config/
export default defineConfig(({ mode }) => {

  const env = loadEnv(mode, __dirname, '')

  return {
    plugins: [react(), eslint()],
    server: {
      host: env.APP_HOST,
      port: env.APP_PORT, // 指定開發伺服器埠號
      open: true, // 啟動時自動開啟瀏覽器
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    build: {
      outDir: 'dist', // 指定 build 輸出資料夾
      sourcemap: true, // 產生 source map 方便除錯
    },
  }
});
