<template>
  <div class="placeholder-container">
    <a-card>
      <h2>{{ routeName }}</h2>
      <p>这是一个动态路由占位页面</p>
      <p>路径: {{ routePath }}</p>
      <p>请根据实际需求创建对应的组件页面</p>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'RoutePlaceholder',
  computed: {
    routeName() {
      return this.$route.name || '未知路由'
    },
    routePath() {
      return this.$route.path
    }
  }
}
</script>

<style scoped>
.placeholder-container {
  padding: 20px;
}
</style>

