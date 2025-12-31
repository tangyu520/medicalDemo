import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from '@/views/Login.vue'
import MainLayout from '@/layouts/MainLayout.vue'
import HelloWorld from '@/components/HelloWorld.vue'
import { addDynamicRoutes } from '@/utils/router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      requiresAuth: false // 登录页不需要认证
    }
  },
  {
    path: '/',
    component: MainLayout,
    meta: {
      requiresAuth: true
    },
    children: [
      {
        path: 'hello',
        name: 'HelloWorld',
        component: HelloWorld,
        meta: {
          title: '首页',
          requiresAuth: true
        }
      }
    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 初始化动态路由（如果已登录且有保存的路由数据）
function initDynamicRoutes() {
  const token = localStorage.getItem('token')
  const savedRoutes = localStorage.getItem('dynamicRoutes')
  
  if (token && savedRoutes) {
    try {
      const routes = JSON.parse(savedRoutes)
      if (routes && routes.length > 0) {
        addDynamicRoutes(router, routes)
        console.log('已恢复动态路由，共', routes.length, '个路由')
      }
    } catch (e) {
      console.error('恢复动态路由失败:', e)
      localStorage.removeItem('dynamicRoutes')
    }
  }
}

// 初始化动态路由
initDynamicRoutes()

// 路由守卫：检查登录状态
router.beforeEach((to, from, next) => {
  // 获取 token
  const token = localStorage.getItem('token')
  
  // 检查路由是否需要认证
  if (to.meta.requiresAuth || to.meta.dynamic) {
    // 需要登录
    if (token) {
      // 已登录，允许访问
      next()
    } else {
      // 未登录，跳转到登录页
      next({
        path: '/login',
        query: { redirect: to.fullPath } // 保存要访问的路径，登录后可以跳转回来
      })
    }
  } else {
    // 不需要登录（如登录页）
    if (to.path === '/login' && token) {
      // 如果已登录，访问登录页时直接跳转到首页
      next('/hello')
    } else {
      next()
    }
  }
})

export default router

