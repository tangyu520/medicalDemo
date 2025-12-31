<template>
  <a-layout class="main-layout">
    <!-- 顶部 Header -->
    <a-layout-header class="layout-header">
      <div class="header-left">
        <img alt="Vue logo" src="../assets/logo.png" class="logo" />
        <span class="app-title">医疗管理系统</span>
      </div>
      <div class="header-right">
        <a-dropdown v-if="userInfo">
          <a class="ant-dropdown-link" @click="e => e.preventDefault()">
            <a-icon type="user" />
            {{ userInfo.name || userInfo.username }}
            <a-icon type="down" />
          </a>
          <a-menu slot="overlay">
            <a-menu-item>
              <span>角色: {{ getRoleName(userInfo.role) }}</span>
            </a-menu-item>
            <a-menu-divider />
            <a-menu-item @click="handleLogout">
              <a-icon type="logout" />
              退出登录
            </a-menu-item>
          </a-menu>
        </a-dropdown>
      </div>
    </a-layout-header>

    <a-layout>
      <!-- 左侧菜单 -->
      <a-layout-sider
        :width="200"
        :collapsed="collapsed"
        :collapsible="true"
        @collapse="onCollapse"
        class="layout-sider"
      >
        <div class="logo-collapsed" v-if="collapsed">
          <img alt="Vue logo" src="../assets/logo.png" style="width: 32px; height: 32px;" />
        </div>
        <a-menu
          mode="inline"
          :selected-keys="selectedKeys"
          :open-keys="openKeys"
          @openChange="onOpenChange"
          @select="onMenuSelect"
          :theme="theme"
          class="menu"
        >
          <!-- 首页菜单项 -->
          <a-menu-item key="/hello">
            <a-icon type="home" />
            <span>首页</span>
          </a-menu-item>

          <!-- 动态路由菜单 -->
          <template v-for="route in menuRoutes">
            <a-menu-item
              v-if="!route.children || route.children.length === 0"
              :key="route.path"
            >
              <a-icon :type="route.meta?.icon || 'file'" />
              <span>{{ route.meta?.title || route.name }}</span>
            </a-menu-item>
            
            <!-- 如果有子菜单 -->
            <a-sub-menu
              v-else
              :key="route.path"
            >
              <span slot="title">
                <a-icon :type="route.meta?.icon || 'folder'" />
                <span>{{ route.meta?.title || route.name }}</span>
              </span>
              <a-menu-item
                v-for="child in route.children"
                :key="child.path"
              >
                <a-icon :type="child.meta?.icon || 'file'" />
                <span>{{ child.meta?.title || child.name }}</span>
              </a-menu-item>
            </a-sub-menu>
          </template>
        </a-menu>
      </a-layout-sider>

      <!-- 右侧内容区域 -->
      <a-layout-content class="layout-content">
        <div class="content-wrapper">
          <router-view />
        </div>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script>
import { logout } from '@/api'

export default {
  name: 'MainLayout',
  data() {
    return {
      collapsed: false,
      theme: 'dark',
      userInfo: null,
      menuRoutes: [],
      selectedKeys: [],
      openKeys: []
    }
  },
  watch: {
    // 监听路由变化，更新选中的菜单项
    '$route'(to) {
      this.updateSelectedKeys(to.path)
    }
  },
  mounted() {
    this.loadUserInfo()
    this.loadMenuRoutes()
    this.updateSelectedKeys(this.$route.path)
  },
  methods: {
    loadUserInfo() {
      const userStr = localStorage.getItem('user')
      if (userStr) {
        try {
          this.userInfo = JSON.parse(userStr)
        } catch (e) {
          console.error('解析用户信息失败:', e)
        }
      }
    },
    loadMenuRoutes() {
      // 从 localStorage 获取动态路由
      const savedRoutes = localStorage.getItem('dynamicRoutes')
      if (savedRoutes) {
        try {
          const routes = JSON.parse(savedRoutes)
          // 过滤出需要显示在菜单中的路由
          this.menuRoutes = routes.filter(route => {
            // 可以根据 meta 中的 hideInMenu 字段来决定是否显示
            return !route.meta?.hideInMenu
          })
        } catch (e) {
          console.error('解析动态路由失败:', e)
          this.menuRoutes = []
        }
      }
    },
    updateSelectedKeys(path) {
      // 设置当前选中的菜单项
      this.selectedKeys = [path]
      
      // 如果是子路由，也要打开对应的父菜单
      const route = this.menuRoutes.find(r => {
        if (r.children) {
          return r.children.some(child => child.path === path)
        }
        return r.path === path
      })
      
      if (route && route.children) {
        this.openKeys = [route.path]
      }
    },
    onCollapse(collapsed) {
      this.collapsed = collapsed
    },
    onOpenChange(openKeys) {
      this.openKeys = openKeys
    },
    onMenuSelect({ key }) {
      // 菜单项被选中时跳转到对应路由
      if (key && key !== this.$route.path) {
        this.$router.push(key)
      }
    },
    getRoleName(role) {
      const roleMap = {
        admin: '管理员',
        doctor: '医生',
        patient: '患者'
      }
      return roleMap[role] || role
    },
    async handleLogout() {
      try {
        await logout()
        this.$message.success('登出成功')
      } catch (error) {
        console.error('登出失败:', error)
      } finally {
        // 清除本地存储
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        localStorage.removeItem('dynamicRoutes')
        sessionStorage.removeItem('token')
        
        // 跳转到登录页
        this.$router.push('/login')
      }
    }
  }
}
</script>

<style scoped>
.main-layout {
  min-height: 100vh;
}

.layout-header {
  background: #fff;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 64px;
}

.header-left {
  display: flex;
  align-items: center;
}

.logo {
  height: 40px;
  margin-right: 16px;
}

.app-title {
  font-size: 18px;
  font-weight: bold;
  color: #1890ff;
}

.header-right {
  display: flex;
  align-items: center;
}

.layout-sider {
  position: fixed;
  left: 0;
  top: 64px;
  bottom: 0;
  overflow: auto;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.logo-collapsed {
  text-align: center;
  padding: 16px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.menu {
  height: 100%;
  border-right: 0;
}

.layout-content {
  margin-left: 200px;
  margin-top: 64px;
  transition: margin-left 0.2s;
}

.content-wrapper {
  padding: 24px;
  background: #f0f2f5;
  min-height: calc(100vh - 64px);
}
</style>

<style>
/* 全局样式：当侧边栏收起时调整内容区域 */
.main-layout .ant-layout-sider-collapsed ~ .ant-layout .layout-content {
  margin-left: 80px;
}
</style>

