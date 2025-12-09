import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
    server: {
    open: true, // 启动时自动打开浏览器
    port: 5173, // Vite 默认端口
    proxy: {
      // 匹配以 /api 开头的请求（自定义前缀）
      '/api': {
        target: 'http://localhost:9527', // 后端接口基地址（如 Express/Koa 服务）
        changeOrigin: true, // 开启跨域（关键：让后端认为请求来自代理服务器，而非浏览器）
        //rewrite: (path) => path.replace(/^\/api/, '') // 可选：移除请求路径中的 /api 前缀
      }
    }
  }
})

