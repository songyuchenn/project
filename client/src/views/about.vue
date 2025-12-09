<template>
  <div class="about-container">
    <h1>关于博主</h1>
    
    <div class="blogger-profile">
      <div class="profile-header">
        <div class="profile-avatar">
          <span>数码菌</span>
        </div>
        <div class="profile-info">
          <h2>数码科技探索者</h2>
          <p class="profile-tagline">专注于手机、电脑、智能硬件测评与数码资讯分享</p>
          <div class="profile-stats">
            <div class="stat-item">
              <span class="stat-number">500+</span>
              <span class="stat-label">测评文章</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">10W+</span>
              <span class="stat-label">关注粉丝</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">5年</span>
              <span class="stat-label">行业经验</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="profile-intro">
        <h3>博主简介</h3>
        <p>大家好！我是一名专注于数码领域的科技博主，拥有5年以上的数码产品测评经验。从手机、电脑到各种智能硬件，我都会进行深入体验和客观评价。</p>
        <p>我的测评风格注重实际使用体验，不盲目追求参数，致力于为大家提供最真实、最有价值的数码产品信息。无论是旗舰机还是性价比之选，我都会用专业的眼光为大家分析利弊。</p>
        <p>除了产品测评，我还会分享数码资讯、使用技巧和行业动态，帮助大家更好地了解和使用数码产品。</p>
      </div>
    </div>
    
    <div class="blogger-skills">
      <h2>专业领域</h2>
      <div class="skills-grid">
        <div class="skill-item">
          <div class="skill-icon">📱</div>
          <h3>手机测评</h3>
          <p>旗舰机/性价比机型/折叠屏深度体验</p>
        </div>
        <div class="skill-item">
          <div class="skill-icon">💻</div>
          <h3>电脑硬件</h3>
          <p>笔记本/台式机/外设性能测试与推荐</p>
        </div>
        <div class="skill-item">
          <div class="skill-icon">📷</div>
          <h3>影像技术</h3>
          <p>手机摄影/相机设备/图像处理技巧</p>
        </div>
        <div class="skill-item">
          <div class="skill-icon">🤖</div>
          <h3>智能硬件</h3>
          <p>智能家居/穿戴设备/AI产品体验</p>
        </div>
      </div>
    </div>
    
    <div class="blogger-highlights">
      <h2>精彩内容</h2>
      <div class="highlight-cards">
        <div class="highlight-card">
          <div class="card-icon">🏆</div>
          <h3>年度机皇测评</h3>
          <p>深入对比2023年各大旗舰手机，选出真正的机皇</p>
        </div>
        <div class="highlight-card">
          <div class="card-icon">⚡</div>
          <h3>快充技术解析</h3>
          <p>从10W到200W，快充技术的发展与未来</p>
        </div>
        <div class="highlight-card">
          <div class="card-icon">📈</div>
          <h3>数码行业趋势</h3>
          <p>2024年数码行业发展预测与分析</p>
        </div>
      </div>
    </div>
    
    <div class="contact-info">
      <h2>关注我</h2>
      <p>想要获取更多数码资讯和测评内容，欢迎关注我的社交媒体账号：</p>
      <div class="contact-links">
        <a href="#" class="contact-link">
          <span class="link-icon">📱</span>
          <span class="link-text">微信公众号：数码菌</span>
        </a>
        <a href="#" class="contact-link">
          <span class="link-icon">📺</span>
          <span class="link-text">B站：数码科技探索者</span>
        </a>
        <a href="#" class="contact-link">
          <span class="link-icon">🐦</span>
          <span class="link-text">微博：@数码菌</span>
        </a>
        <a href="#" class="contact-link">
          <span class="link-icon">📧</span>
          <span class="link-text">商务合作：contact@digitalblogger.com</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
// 可以在这里添加需要的逻辑
</script>

<style scoped>
.about-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.blogger-profile,
.blogger-skills,
.blogger-highlights,
.contact-info {
  margin-bottom: 40px;
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.blogger-profile h2,
.blogger-skills h2,
.blogger-highlights h2,
.contact-info h2 {
  color: #409EFF;
  margin-bottom: 20px;
  border-bottom: 2px solid #ecf5ff;
  padding-bottom: 10px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409EFF, #67C23A);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(64, 158, 255, 0.3);
}

.profile-info h2 {
  margin: 0 0 10px 0;
  color: #303133;
  border: none;
  padding: 0;
  font-size: 28px;
}

.profile-tagline {
  color: #606266;
  font-size: 16px;
  margin-bottom: 20px;
}

.profile-stats {
  display: flex;
  gap: 30px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: #409EFF;
}

.stat-label {
  display: block;
  font-size: 14px;
  color: #909399;
}

.profile-intro h3 {
  color: #303133;
  margin-bottom: 15px;
  font-size: 20px;
}

.profile-intro p {
  color: #606266;
  line-height: 1.8;
  margin-bottom: 15px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.skill-item {
  text-align: center;
  padding: 25px;
  background-color: #f5f7fa;
  border-radius: 8px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.skill-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.skill-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.skill-item h3 {
  color: #303133;
  margin-bottom: 10px;
  font-size: 18px;
}

.skill-item p {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
}

.highlight-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.highlight-card {
  padding: 25px;
  background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border-radius: 8px;
  text-align: center;
  border-left: 4px solid #409EFF;
}

.card-icon {
  font-size: 36px;
  margin-bottom: 15px;
}

.highlight-card h3 {
  color: #303133;
  margin-bottom: 10px;
  font-size: 18px;
}

.highlight-card p {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
}

.contact-links {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 8px;
  color: #303133;
  text-decoration: none;
  transition: background-color 0.3s ease;
}

.contact-link:hover {
  background-color: #ecf5ff;
  color: #409EFF;
}

.link-icon {
  font-size: 20px;
}

.link-text {
  font-size: 15px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }
  
  .profile-stats {
    justify-content: center;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .highlight-cards {
    grid-template-columns: 1fr;
  }
}
</style>