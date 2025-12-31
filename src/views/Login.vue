<template>
  <div class="login-container">
    <a-card class="login-card" :bordered="false">
      <template slot="title">
        <h2 style="text-align: center; margin: 0;">用户登录</h2>
      </template>
      
      <a-form
        :form="form"
        @submit="handleSubmit"
        class="login-form"
      >
        <a-form-item>
          <a-input
            v-decorator="[
              'username',
              {
                rules: [{ required: true, message: '请输入用户名!' }],
              }
            ]"
            placeholder="用户名"
            size="large"
          >
            <a-icon slot="prefix" type="user" style="color: rgba(0,0,0,.25)" />
          </a-input>
        </a-form-item>

        <a-form-item>
          <a-input
            v-decorator="[
              'password',
              {
                rules: [{ required: true, message: '请输入密码!' }],
              }
            ]"
            type="password"
            placeholder="密码"
            size="large"
          >
            <a-icon slot="prefix" type="lock" style="color: rgba(0,0,0,.25)" />
          </a-input>
        </a-form-item>

        <a-form-item>
          <a-button
            type="primary"
            html-type="submit"
            size="large"
            :loading="loading"
            block
          >
            登录
          </a-button>
        </a-form-item>
      </a-form>

      <div class="login-tips">
        <p>测试账号：</p>
        <p>管理员：admin / admin123</p>
        <p>医生：doctor001 / doctor123</p>
        <p>患者：patient001 / patient123</p>
      </div>
    </a-card>
  </div>
</template>

<script>
import { login, getMedicalRoutes } from '@/api'
import { addDynamicRoutes } from '@/utils/router'

export default {
  name: 'LoginPage',
  data() {
    return {
      form: this.$form.createForm(this),
      loading: false
    }
  },
  methods: {
    async handleSubmit(e) {
      e.preventDefault()
      this.form.validateFields(async (err, values) => {
        if (!err) {
          this.loading = true
          try {
            // 1. 登录
            const result = await login({
              username: values.username,
              password: values.password
            })
            
            // 2. 保存 token 和用户信息
            if (result.token) {
              localStorage.setItem('token', result.token)
            }
            if (result.user) {
              localStorage.setItem('user', JSON.stringify(result.user))
            }
            
            // 3. 根据用户角色获取动态路由
            try {
              const routeResult = await getMedicalRoutes({
                role: result.user?.role || 'patient'
              })
              
              // 4. 添加动态路由
              if (routeResult && routeResult.routes && routeResult.routes.length > 0) {
                addDynamicRoutes(this.$router, routeResult.routes)
                // 保存路由数据到 localStorage，用于后续使用
                localStorage.setItem('dynamicRoutes', JSON.stringify(routeResult.routes))
                console.log('动态路由加载成功，共', routeResult.routes.length, '个路由')
              }
            } catch (routeError) {
              console.error('获取动态路由失败:', routeError)
              // 即使获取路由失败，也允许登录
              this.$message.warning('获取动态路由失败，但登录成功')
            }
            
            this.$message.success('登录成功！')
            
            // 5. 跳转到之前想访问的页面，如果没有则跳转到 HelloWorld 页面
            const redirect = this.$route.query.redirect || '/hello'
            this.$router.push(redirect)
          } catch (error) {
            this.$message.error(error.message || '登录失败，请检查用户名和密码')
          } finally {
            this.loading = false
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
}

.login-form {
  margin-top: 20px;
}

.login-tips {
  margin-top: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 12px;
  color: #666;
}

.login-tips p {
  margin: 5px 0;
}
</style>

