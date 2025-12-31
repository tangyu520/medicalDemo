<template>
  <div class="hello">
    <a-card>
          <h1>{{ msg || 'Welcome to Your Vue.js App' }}</h1>
          
          <a-alert
            v-if="userInfo"
            :message="`欢迎，${userInfo.name || userInfo.username}！`"
            type="success"
            show-icon
            style="margin-bottom: 20px;"
          />
          
          <p>
            For a guide and recipes on how to configure / customize this project,<br>
            check out the
            <a href="https://cli.vuejs.org" target="_blank" rel="noopener">vue-cli documentation</a>.
          </p>
          
          <h3>Installed CLI Plugins</h3>
          <ul>
            <li><a href="https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-babel" target="_blank" rel="noopener">babel</a></li>
            <li><a href="https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-eslint" target="_blank" rel="noopener">eslint</a></li>
          </ul>
          
          <h3>Essential Links</h3>
          <ul>
            <li><a href="https://vuejs.org" target="_blank" rel="noopener">Core Docs</a></li>
            <li><a href="https://forum.vuejs.org" target="_blank" rel="noopener">Forum</a></li>
            <li><a href="https://chat.vuejs.org" target="_blank" rel="noopener">Community Chat</a></li>
            <li><a href="https://twitter.com/vuejs" target="_blank" rel="noopener">Twitter</a></li>
            <li><a href="https://news.vuejs.org" target="_blank" rel="noopener">News</a></li>
          </ul>
          
          <h3>Ecosystem</h3>
          <ul>
            <li><a href="https://router.vuejs.org" target="_blank" rel="noopener">vue-router</a></li>
            <li><a href="https://vuex.vuejs.org" target="_blank" rel="noopener">vuex</a></li>
            <li><a href="https://github.com/vuejs/vue-devtools#vue-devtools" target="_blank" rel="noopener">vue-devtools</a></li>
            <li><a href="https://vue-loader.vuejs.org" target="_blank" rel="noopener">vue-loader</a></li>
            <li><a href="https://github.com/vuejs/awesome-vue" target="_blank" rel="noopener">awesome-vue</a></li>
          </ul>
          
          <a-divider>动态路由</a-divider>
          
          <div v-if="dynamicRoutes.length > 0">
            <h3>可访问的医疗功能（{{ dynamicRoutes.length }} 个）</h3>
            <a-row :gutter="[16, 16]">
              <a-col :xs="24" :sm="12" :md="8" :lg="6" v-for="route in dynamicRoutes" :key="route.path">
                <a-card 
                  :hoverable="true" 
                  style="margin-bottom: 16px; cursor: pointer;"
                  @click="navigateToRoute(route.path)"
                >
                  <a-icon :type="route.meta?.icon || 'file'" style="font-size: 24px; color: #1890ff; margin-bottom: 8px;" />
                  <p style="margin: 0; font-weight: bold;">{{ route.meta?.title || route.name }}</p>
                  <p style="margin: 4px 0 0 0; font-size: 12px; color: #999;">{{ route.path }}</p>
                </a-card>
              </a-col>
            </a-row>
          </div>
          <a-empty v-else description="暂无动态路由" />
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },
  data() {
    return {
      userInfo: null,
      dynamicRoutes: []
    }
  },
  mounted() {
    // 从 localStorage 获取用户信息
    const userStr = localStorage.getItem('user')
    if (userStr) {
      try {
        this.userInfo = JSON.parse(userStr)
      } catch (e) {
        console.error('解析用户信息失败:', e)
      }
    }
    
    // 获取动态路由列表
    this.loadDynamicRoutes()
  },
  methods: {
    loadDynamicRoutes() {
      // 从 localStorage 获取动态路由
      const savedRoutes = localStorage.getItem('dynamicRoutes')
      if (savedRoutes) {
        try {
          this.dynamicRoutes = JSON.parse(savedRoutes)
        } catch (e) {
          console.error('解析动态路由失败:', e)
          this.dynamicRoutes = []
        }
      }
    },
    navigateToRoute(path) {
      // 检查路由是否存在
      const route = this.$router.resolve(path)
      if (route && route.route) {
        this.$router.push(path)
      } else {
        this.$message.warning('路由不存在或尚未加载')
      }
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.hello {
  text-align: left;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>
