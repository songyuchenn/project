<template>
  <div class="nav-container">
    <div class="nav">
      <!-- 左侧导航链接 -->
      <div class="nav-left">
        <router-link to="/" class="nav-link">
          <Icon type="home" size="18" />
          首页
        </router-link>
        <router-link to="/about" class="nav-link">
          <Icon type="about" size="18" />
          关于我们
        </router-link>
        <router-link to="/news" class="nav-link">
          <Icon type="dialog" size="18" />
          最新动态
        </router-link>
        <router-link to="/comment" class="nav-link">
          <Icon type="comment" size="18" />
          留言板
        </router-link>
      </div>
      
      <!-- 中间弹性空间，窗口缩小时会压缩这部分 -->
      <div class="nav-center"></div>
      
      <!-- 右侧用户状态和操作链接 -->
      <div class="nav-right">
        <!-- 用户状态显示 -->
        <div v-if="store.getters.status === 'unlog'" class="status-container">
          <Avartar :url="url.default" :size="24" class="user-avatar" />
          <a class="status-link">未登录</a>
        </div>
        <div v-if="store.getters.status === 'login'" class="status-container">
          <Avartar :url="currentAvatar" :size="24" class="user-avatar" />
          <a class="status-link user-name">{{ store.state.user.username }}</a>
        </div>
        <a v-if="store.getters.status === 'loading'" class="status-link">登录中...</a>
        
        <!-- 登录/登出按钮 -->
        <router-link v-if="store.getters.status === 'unlog'" to="/login" class="nav-link login-btn">
          <Icon type="login" size="18" />
          登录
        </router-link>
  
        <a @click.prevent="handleLogout" href="" v-if="store.getters.status === 'login'" class="nav-link logout-btn">
          登出
        </a>
  
        
        <!-- 注册链接 -->
        <router-link to="/adduser" v-if="store.getters.status === 'unlog'" class="nav-link register-btn">注册账号</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import store from '../store';
import { useRouter } from 'vue-router';
import Avartar from './avartar.vue';
import Icon from './Icon.vue';

const router = useRouter();

// 头像URL配置
let url ={
    default:'https://img2.baidu.com/it/u=1678437142,1513009508&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800',
    avatar1:'https://img0.baidu.com/it/u=3814086857,666837260&fm=253&fmt=auto&app=120&f=JPEG?w=500&h=500',
    avatar2:'https://img0.baidu.com/it/u=2147764220,2705188806&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
    avatar3:'https://img2.baidu.com/it/u=861095135,1582223000&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500'
}

// 随机选择头像
function getRandomAvatar() {
  const avatarKeys = Object.keys(url).filter(key => key !== 'default');
  const randomKey = avatarKeys[Math.floor(Math.random() * avatarKeys.length)];
  return url[randomKey];
}

// 当前头像URL
const currentAvatar = getRandomAvatar();

// 处理登出
async function handleLogout() {
  await store.dispatch('Loginout');
  router.push('/login');
}
</script>

<style scoped>
.nav-container {
  width: 100%;
  background-color: #ffffff;
  padding: 8px 0;
  border-bottom: 1px solid #e0e0e0;
}

.nav {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 左侧导航 */
.nav-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* 中间弹性空间，窗口缩小时会压缩 */
.nav-center {
  flex: 1;
}

/* 右侧用户状态和操作 */
.nav-right {
  display: flex;
  align-items: center;
  gap: 20px;

}

.nav-link, .status-link {
  text-decoration: none;
  color: #333333;
  padding: 6px 12px;
  transition: color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link:hover {
  color: #409EFF;
}

.user-name {
  color: #409EFF;
}

.login-btn {
  color: #409EFF;
}

.logout-btn {
  color: #666666;
}

.register-btn {
  color: #409EFF;
}

.status-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  position: relative;
  margin-top: -2px;
}
.avartar-container{
    position: relative;
    left: 10px;
    top: 2px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav {
    padding: 0 10px;
  }
  
  .nav-left, .nav-right {
    gap: 10px;
  }
}
</style>