<template>
  <div class="layout-container">
    <div class="layout-content">
      <!-- Header Slot -->
      <header class="layout-header">
        <slot name="header">默认头部</slot>
      </header>
      
      <!-- Main Content Slot -->
      <main class="layout-main">
        <slot>默认内容</slot>
      </main>
      
      <!-- Footer Slot -->
      <footer class="layout-footer">
        <slot name="footer">默认底部</slot>
      </footer>
    </div>
  </div>
</template>

<script setup>
// Vue 3 Composition API
</script>

<style scoped>
.layout-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(245, 247, 250, 0.95);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  overflow: auto;
}

.layout-content {
  width: 100%;
  max-width: 1200px;
  min-height: 80vh;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: all 0.3s ease;
}

.layout-content:hover {
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

.layout-header {
  padding: 25px 40px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.layout-main {
  padding: 40px;
  flex: 1;
  overflow-y: auto;
  box-sizing: border-box;
}

.layout-footer {
  padding: 20px 40px;
  background-color: #f8f9fa;
  border-top: 1px solid #e9ecef;
  text-align: center;
  font-size: 14px;
  color: #6c757d;
  flex-shrink: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .layout-container {
    padding: 10px;
  }
  
  .layout-content {
    min-height: 90vh;
  }
  
  .layout-header {
    padding: 20px;
  }
  
  .layout-main {
    padding: 20px;
  }
  
  .layout-footer {
    padding: 15px 20px;
  }
}

/* 滚动条样式 */
.layout-main::-webkit-scrollbar {
  width: 8px;
}

.layout-main::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.layout-main::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.layout-main::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>