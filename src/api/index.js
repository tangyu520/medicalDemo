import request from '@/utils/request'

// ==================== 认证相关 API ====================

// 用户注册
export function register(data) {
  return request({
    url: '/auth/register',
    method: 'post',
    data
  })
}

// 用户登录
export function login(data) {
  return request({
    url: '/auth/login',
    method: 'post',
    data
  })
}

// 用户登出
export function logout() {
  return request({
    url: '/auth/logout',
    method: 'post'
  })
}

// 获取当前用户信息
export function getCurrentUser() {
  return request({
    url: '/auth/me',
    method: 'get'
  })
}

// ==================== 医疗相关 API ====================

// 获取医疗路由配置
export function getMedicalRoutes(params) {
  return request({
    url: '/medical/routes',
    method: 'get',
    params
  })
}

// 获取特定科室的医生列表
export function getDepartmentDoctors(departmentId) {
  return request({
    url: `/medical/departments/${departmentId}/doctors`,
    method: 'get'
  })
}

// ==================== 健康检查 API ====================

// 健康检查
export function healthCheck() {
  return request({
    url: '/health',
    method: 'get'
  })
}

