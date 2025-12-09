<template>
  <div class="home-container">
    <!-- 顶部Banner -->
    <div class="hero-banner">
      <div class="hero-content">
        <h1>数码科技探索者</h1>
        <p>专注于数码产品测评与科技资讯分享</p>
        <p class="hero-subtitle">用专业的眼光，带你了解最新、最酷的数码产品</p>
        <div class="hero-buttons">
          <router-link to="/news" class="primary-btn">查看最新测评</router-link>
          <router-link to="/about" class="secondary-btn">了解博主</router-link>
        </div>
      </div>
    </div>
    
    <!-- 欢迎信息 -->
    <div class="welcome-message">
      <p v-if="user">欢迎回来，{{ user.name || user.username }}！继续探索数码世界吧～</p>
      <p v-else>欢迎来到数码科技探索者的个人主页，登录后可参与评论互动！</p>
    </div>
    
    <!-- 内容分类 -->
    <div class="content-categories">
      <h2>内容分类</h2>
      <div class="category-cards">
        <div class="category-card">
          <div class="category-icon">📱</div>
          <router-link to="/news">
            <h3>手机测评</h3>
            <p>旗舰机/性价比机型深度体验</p>
          </router-link>
        </div>
        
        <div class="category-card">
          <div class="category-icon">💻</div>
          <router-link to="/news">
            <h3>电脑硬件</h3>
            <p>笔记本/台式机/外设性能测试</p>
          </router-link>
        </div>
        
        <div class="category-card">
          <div class="category-icon">📷</div>
          <router-link to="/news">
            <h3>影像技术</h3>
            <p>手机摄影/相机设备使用技巧</p>
          </router-link>
        </div>
        
        <div class="category-card">
          <div class="category-icon">🤖</div>
          <router-link to="/news">
            <h3>智能硬件</h3>
            <p>智能家居/穿戴设备体验分享</p>
          </router-link>
        </div>
      </div>
    </div>
    
    <!-- 热门推荐 -->
    <div class="featured-content">
      <h2>热门推荐</h2>
      <div class="featured-cards">
        <div class="featured-card">
          <div class="card-badge">🔥 爆款</div>
          <h3>2023年度旗舰机横评</h3>
          <p>五大旗舰手机深度对比，谁才是真正的机皇？</p>
          <router-link to="/news/1" class="read-more">查看详情 →</router-link>
        </div>
        
        <div class="featured-card">
          <div class="card-badge">✨ 新品</div>
          <h3>最新快充技术解析</h3>
          <p>10分钟充满5000mAh，这项技术将改变什么？</p>
          <router-link to="/news/2" class="read-more">查看详情 →</router-link>
        </div>
        
        <div class="featured-card">
          <div class="card-badge">💡 技巧</div>
          <h3>手机拍照进阶技巧</h3>
          <p>打开这些设置，让你的手机拍照直逼专业相机</p>
          <router-link to="/news/5" class="read-more">查看详情 →</router-link>
        </div>
      </div>
    </div>
    
    <!-- 关于博主 -->
    <div class="about-section">
      <h2>关于博主</h2>
      <div class="about-content">
        <p>我是一名专注于数码领域的科技博主，拥有5年以上的数码产品测评经验。</p>
        <p>从手机、电脑到各种智能硬件，我都会进行深入体验和客观评价，致力于为大家提供最真实、最有价值的数码产品信息。</p>
        <router-link to="/about" class="learn-more">了解更多 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import store from '../store';

// 获取当前用户信息
const user = computed(() => store.state.user);
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
  text-align: center;
}

/* 顶部Banner */
.hero-banner {
  background: linear-gradient(135deg, #409EFF 0%, #67C23A 100%);
  color: white;
  padding: 80px 20px;
  margin-bottom: 30px;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 4px 20px rgba(64, 158, 255, 0.3);
}

.hero-content h1 {
  font-size: 48px;
  margin: 0 0 15px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-content p {
  font-size: 20px;
  margin: 0 0 10px 0;
}

.hero-subtitle {
  font-size: 16px !important;
  opacity: 0.9;
  margin-bottom: 30px !important;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.primary-btn, .secondary-btn {
  padding: 12px 30px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
  transition: all 0.3s ease;
  display: inline-block;
}

.primary-btn {
  background-color: white;
  color: #409EFF;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.4);
}

.secondary-btn {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.5);
}

.secondary-btn:hover {
  background-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

/* 欢迎信息 */
.welcome-message {
  margin: 30px 20px;
  font-size: 18px;
  color: #606266;
}

/* 内容分类 */
.content-categories {
  margin: 50px 20px;
}

.content-categories h2 {
  color: #303133;
  margin-bottom: 30px;
  font-size: 28px;
}

.category-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  justify-content: center;
}

.category-card {
  background-color: #fff;
  border-radius: 12px;
  padding: 30px 20px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #f0f0f0;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  border-color: #409EFF;
}

.category-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.category-card a {
  text-decoration: none;
  color: #333;
}

.category-card h3 {
  color: #409EFF;
  margin-bottom: 10px;
  font-size: 20px;
}

.category-card p {
  color: #606266;
  font-size: 14px;
}

/* 热门推荐 */
.featured-content {
  margin: 50px 20px;
}

.featured-content h2 {
  color: #303133;
  margin-bottom: 30px;
  font-size: 28px;
}

.featured-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
  justify-content: center;
}

.featured-card {
  background-color: #fff;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  text-align: left;
  position: relative;
  overflow: hidden;
}

.featured-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.card-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: #409EFF;
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.featured-card h3 {
  color: #303133;
  margin: 0 0 15px 0;
  font-size: 18px;
  line-height: 1.4;
}

.featured-card p {
  color: #606266;
  margin: 0 0 20px 0;
  font-size: 14px;
  line-height: 1.6;
}

.read-more {
  color: #409EFF;
  text-decoration: none;
  font-size: 14px;
  font-weight: bold;
  transition: color 0.3s ease;
}

.read-more:hover {
  color: #66b1ff;
}

/* 关于博主 */
.about-section {
  margin: 50px 20px 80px 20px;
  padding: 30px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 12px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
}

.about-section h2 {
  color: #303133;
  margin-bottom: 20px;
  font-size: 28px;
}

.about-content p {
  color: #606266;
  margin: 0 0 15px 0;
  font-size: 16px;
  line-height: 1.8;
}

.learn-more {
  color: #409EFF;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
  transition: color 0.3s ease;
}

.learn-more:hover {
  color: #66b1ff;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 36px;
  }
  
  .hero-content p {
    font-size: 18px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .primary-btn, .secondary-btn {
    width: 200px;
  }
  
  .category-cards, .featured-cards {
    grid-template-columns: 1fr;
  }
  
  .content-categories h2, .featured-content h2, .about-section h2 {
    font-size: 24px;
  }
}
</style>