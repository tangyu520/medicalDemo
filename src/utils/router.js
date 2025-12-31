/**
 * 路由工具函数
 * 用于处理动态路由的添加和管理
 */

/**
 * 组件名称映射表
 * 将后端返回的组件名称映射到实际的 Vue 组件
 */
const componentMap = {
  // 基础医疗页面
  'MedicalHome': () => import('@/views/medical/MedicalHome.vue'),
  'Departments': () => import('@/views/medical/Departments.vue'),
  'Doctors': () => import('@/views/medical/Doctors.vue'),
  'Appointments': () => import('@/views/medical/Appointments.vue'),
  'MyAppointments': () => import('@/views/medical/MyAppointments.vue'),
  'MedicalReports': () => import('@/views/medical/MedicalReports.vue'),
  'Prescriptions': () => import('@/views/medical/Prescriptions.vue'),
  'MedicalRecords': () => import('@/views/medical/MedicalRecords.vue'),
  // 医生角色页面
  'DoctorSchedule': () => import('@/views/medical/doctor/DoctorSchedule.vue'),
  'DoctorPatients': () => import('@/views/medical/doctor/DoctorPatients.vue'),
  'Diagnosis': () => import('@/views/medical/doctor/Diagnosis.vue'),
  // 管理员角色页面
  'AdminDoctors': () => import('@/views/medical/admin/AdminDoctors.vue'),
  'AdminDepartments': () => import('@/views/medical/admin/AdminDepartments.vue'),
  'AdminAppointments': () => import('@/views/medical/admin/AdminAppointments.vue'),
  'MedicalStatistics': () => import('@/views/medical/admin/MedicalStatistics.vue'),
  // 其他页面
  'DoctorDetail': () => import('@/views/Placeholder.vue')
}

/**
 * 根据组件名称获取组件
 * @param {String} componentName - 组件名称
 */
function getComponentByName(componentName) {
  if (componentMap[componentName]) {
    return componentMap[componentName]
  }
  // 如果找不到对应的组件，返回占位组件
  console.warn(`组件 ${componentName} 未找到，使用占位组件`)
  return () => import('@/views/Placeholder.vue')
}

/**
 * 动态添加路由
 * @param {Object} router - Vue Router 实例
 * @param {Array} routes - 路由配置数组
 */
export function addDynamicRoutes(router, routes) {
  if (!routes || !Array.isArray(routes) || routes.length === 0) {
    console.warn('没有可添加的动态路由')
    return
  }

  // 将后端返回的路由数据转换为 Vue Router 格式
  const formattedRoutes = routes.map(route => {
    const component = route.component 
      ? getComponentByName(route.component)
      : () => import('@/views/Placeholder.vue')

    return {
      path: route.path,
      name: route.name,
      component: component,
      meta: {
        ...route.meta,
        dynamic: true, // 标记为动态路由
        originalComponent: route.component // 保存原始组件名称
      }
    }
  })

  // 添加到路由中
  // 在 Vue Router 3.x 中，我们需要将动态路由添加到 MainLayout 的子路由中
  formattedRoutes.forEach(route => {
    // 检查路由是否已存在（通过路径判断）
    let existingRoute = false
    router.options.routes.forEach(r => {
      if (r.path === route.path) {
        existingRoute = true
      }
      if (r.children) {
        r.children.forEach(child => {
          if (child.path === route.path || child.path === route.path.replace(/^\//, '')) {
            existingRoute = true
          }
        })
      }
    })
    
    if (!existingRoute) {
      // 找到 MainLayout 路由（通过检查是否有 children 且包含 HelloWorld 路由来判断）
      const mainLayoutRoute = router.options.routes.find(r => {
        return r.children && r.children.some(child => child.name === 'HelloWorld')
      })
      
      if (mainLayoutRoute && mainLayoutRoute.children) {
        // 确保路径格式正确（去掉开头的 /，因为子路由是相对路径）
        const childPath = route.path.startsWith('/') ? route.path.substring(1) : route.path
        const childRoute = {
          ...route,
          path: childPath
        }
        mainLayoutRoute.children.push(childRoute)
        console.log('已添加动态路由到 MainLayout:', route.path, '->', childPath, route.name)
      } else {
        // 如果找不到 MainLayout，直接添加路由（作为根路由）
        router.addRoute(route)
        console.log('已添加动态路由（根路由）:', route.path, route.name)
      }
    } else {
      console.warn('路由已存在，跳过:', route.path)
    }
  })
}

/**
 * 清除所有动态路由
 */
export function removeDynamicRoutes() {
  // 注意：Vue Router 3.x 没有直接删除路由的方法
  // 可以通过重新创建 router 实例来实现，但这里我们只清除 localStorage
  localStorage.removeItem('dynamicRoutes')
  console.log('已清除动态路由数据')
}

