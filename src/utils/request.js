import axios from 'axios'
import { Message } from 'ant-design-vue'

// 创建 axios 实例
// 如果配置了代理，可以使用相对路径 '/api'
// 如果没有配置代理，使用完整地址 'http://localhost:3000/api'
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API || '/api', // 基础请求地址（使用代理）
  timeout: 10000 // 请求超时时间
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么
    // 可以在这里添加 token
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    
    // 可以添加其他请求头
    config.headers['Content-Type'] = config.headers['Content-Type'] || 'application/json'
    
    return config
  },
  error => {
    // 对请求错误做些什么
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    const res = response.data
    
    // 根据后端接口规范，使用 success 字段判断请求是否成功
    // 后端返回格式: { success: true/false, message: '...', data: {...} }
    if (res.success === false) {
      Message.error(res.message || '请求失败')
      
      // 如果后端返回了错误信息，直接返回错误
      return Promise.reject(new Error(res.message || '请求失败'))
    }
    
    // 请求成功，返回 data 部分
    // 如果后端返回的数据格式是 { success: true, data: {...} }
    // 则直接返回 data 部分，如果没有 data 则返回整个 res
    return res.data !== undefined ? res.data : res
  },
  error => {
    // 对响应错误做点什么
    console.error('响应错误:', error)
    
    let message = '请求失败'
    
    if (error.response) {
      // 服务器返回了错误状态码
      switch (error.response.status) {
        case 400:
          message = '请求参数错误'
          break
        case 401:
          message = '未授权，请重新登录'
          localStorage.removeItem('token')
          sessionStorage.removeItem('token')
          // router.push('/login')
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求的资源不存在'
          break
        case 500:
          message = '服务器内部错误'
          break
        case 502:
          message = '网关错误'
          break
        case 503:
          message = '服务不可用'
          break
        case 504:
          message = '网关超时'
          break
        default:
          message = error.response.data?.message || `请求失败: ${error.response.status}`
      }
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      message = '网络错误，请检查网络连接'
    } else {
      // 发送请求时出了点问题
      message = error.message || '请求失败'
    }
    
    Message.error(message)
    return Promise.reject(error)
  }
)

export default service

