<template>
  <div class="app-container">
    <!-- 应用导航组件 -->
    <Nav />
    <!-- 主内容区域 -->
    <div class="views">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import Nav from './components/nav.vue';
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.views {
  display: flex;
  justify-content: center;
  flex: 1;
  padding: 20px;
}
</style>