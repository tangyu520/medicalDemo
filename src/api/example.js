/**
 * API 使用示例
 * 在组件中导入并使用这些 API
 */

import { login, register, getCurrentUser, getMedicalRoutes } from '@/api'

// 示例 1: 在组件中使用登录 API
export const loginExample = {
  methods: {
    async handleLogin() {
      try {
        const result = await login({
          username: 'admin',
          password: 'admin123'
        })
        
        // 登录成功后，result 包含 { user: {...}, token: '...' }
        // 因为响应拦截器已经提取了 data 部分
        console.log('登录成功:', result)
        
        // 保存 token
        if (result.token) {
          localStorage.setItem('token', result.token)
        }
        
        // 保存用户信息
        if (result.user) {
          localStorage.setItem('user', JSON.stringify(result.user))
        }
        
        // 跳转到首页
        // this.$router.push('/')
      } catch (error) {
        console.error('登录失败:', error.message)
      }
    }
  }
}

// 示例 2: 在组件中使用注册 API
export const registerExample = {
  methods: {
    async handleRegister() {
      try {
        const result = await register({
          username: 'newuser',
          password: '123456',
          name: '新用户',
          email: 'newuser@example.com',
          phone: '13800138000',
          role: 'patient'
        })
        
        console.log('注册成功:', result)
        
        // 注册成功后自动登录
        if (result.token) {
          localStorage.setItem('token', result.token)
        }
      } catch (error) {
        console.error('注册失败:', error.message)
      }
    }
  }
}

// 示例 3: 获取当前用户信息
export const getUserInfoExample = {
  methods: {
    async fetchUserInfo() {
      try {
        const result = await getCurrentUser()
        // result 包含 { user: {...} }
        console.log('用户信息:', result.user)
        return result.user
      } catch (error) {
        console.error('获取用户信息失败:', error.message)
        // 如果 token 失效，可以跳转到登录页
        // this.$router.push('/login')
      }
    }
  }
}

// 示例 4: 获取医疗路由配置
export const getRoutesExample = {
  methods: {
    async fetchRoutes() {
      try {
        const result = await getMedicalRoutes({
          role: 'patient',
          permissions: 'view,edit'
        })
        // result 包含 { routes: [...], userRole: '...', permissions: [...] }
        console.log('路由配置:', result.routes)
        return result.routes
      } catch (error) {
        console.error('获取路由失败:', error.message)
      }
    }
  }
}

