<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div class="app">
    <nav class="app-nav" aria-label="页面导航">
      <RouterLink to="/timetable">课程表</RouterLink>
      <RouterLink to="/timetable-column">按列课程表</RouterLink>
      <RouterLink to="/scroll-to-load-more">滚动加载更多</RouterLink>
      <RouterLink to="/javascript-editor">JavaScript 编辑器</RouterLink>
    </nav>
    <!-- keep-alive 用于缓存路由组件，避免重复渲染 -->
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>
</template>

<style scoped>
.app {
  font-family: Arial, sans-serif;
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.app-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 24px;
}

.app-nav a {
  color: #2c3e50;
  text-decoration: none;
}

.app-nav a.router-link-active {
  color: #42b983;
  font-weight: 600;
}

h1 {
  color: #42b983;
  text-align: center;
  margin-bottom: 30px;
}
</style>