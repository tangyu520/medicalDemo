const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // 开发服务器配置
  devServer: {
    port: 8080,
    // 配置代理，解决跨域问题（可选，如果后端已配置 CORS 则不需要）
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        ws: true,
        pathRewrite: {
          '^/api': '/api' // 保持路径不变
        }
      }
    }
  }
})
