<template>
  <div class="comment-container">
    <h1 class="page-title">评论区</h1>
    
    <!-- 发布评论表单 -->
    <div class="comment-form-container">
      <div class="user-info">
        <avartar :url="currentUser.avatar" :size="40" />
        <span class="user-name">{{ currentUser.username }}</span>
      </div>
      <form @submit.prevent="submitComment" class="comment-form">
        <textarea 
          v-model="newComment.content" 
          class="comment-textarea" 
          placeholder="写下你的评论..." 
          rows="3"
          :disabled="!isLogin"
        ></textarea>
        <div class="form-actions">
          <span v-if="!isLogin" class="login-prompt">请先登录再发表评论</span>
          <button 
            type="submit" 
            class="submit-btn" 
            :disabled="!isLogin || !newComment.content.trim()"
          >
            发布评论
          </button>
        </div>
      </form>
    </div>
    
    <!-- 评论列表 -->
    <div class="comment-list">
      <h2 class="list-title">{{ comments.length }} 条评论</h2>
      
      <!-- 评论项 -->
      <div 
        v-for="comment in comments" 
        :key="comment.id" 
        class="comment-item"
      >
        <div class="comment-avatar">
          <avartar :url="comment.user.avatar" :size="40" />
        </div>
        <div class="comment-content">
          <div class="comment-header">
            <span class="comment-username">{{ comment.user.username }}</span>
            <span class="comment-time">{{ formatDate(comment.createdAt) }}</span>
          </div>
          <div class="comment-text">{{ comment.content }}</div>
        </div>
      </div>
      
      <!-- 空评论提示 -->
      <div v-if="comments.length === 0" class="empty-comments">
        <p>暂无评论，快来发表第一条评论吧！</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import Avartar from '../components/avartar.vue';

const store = useStore();

// 检查用户登录状态
const isLogin = computed(() => store.getters.status === 'login');

// 当前用户信息
const currentUser = computed(() => {
  if (isLogin.value) {
    return {
      username: store.state.user.username,
      avatar: store.state.user.avatar || 'https://img2.baidu.com/it/u=1678437142,1513009508&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800'
    };
  } else {
    return {
      username: '游客',
      avatar: 'https://img2.baidu.com/it/u=1678437142,1513009508&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800'
    };
  }
});

// 新评论
const newComment = ref({
  content: ''
});

// 评论列表（模拟数据）
const comments = ref([
  {
    id: 1,
    user: {
      username: '小明',
      avatar: 'https://img0.baidu.com/it/u=3814086857,666837260&fm=253&fmt=auto&app=120&f=JPEG?w=500&h=500'
    },
    content: '这是一条示例评论，欢迎大家参与讨论！',
    createdAt: new Date(Date.now() - 3600000) // 1小时前
  },
  {
    id: 2,
    user: {
      username: '小红',
      avatar: 'https://img0.baidu.com/it/u=2147764220,2705188806&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500'
    },
    content: '支持！这个功能非常实用。',
    createdAt: new Date(Date.now() - 7200000) // 2小时前
  }
]);

// 提交评论
const submitComment = () => {
  if (!newComment.value.content.trim()) return;
  
  const comment = {
    id: Date.now(),
    user: {
      username: currentUser.value.username,
      avatar: currentUser.value.avatar
    },
    content: newComment.value.content.trim(),
    createdAt: new Date()
  };
  
  
  comments.value.unshift(comment);
  
  // 清空输入框
  newComment.value.content = '';
};

// 格式化日期
const formatDate = (date) => {
  const now = new Date();
  const diff = now - date;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 30) return `${days}天前`;
  
  return date.toLocaleDateString();
};

// 组件挂载时的初始化
onMounted(() => {
  
});
</script>

<style scoped>
.comment-container {
  width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.page-title {
  font-size: 24px;
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

/* 评论表单样式 */
.comment-form-container {
  background-color: #f5f7fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.user-info .user-name {
  margin-left: 10px;
  font-weight: 600;
  color: #333;
}

.comment-form {
  display: flex;
  flex-direction: column;
}

.comment-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  resize: vertical;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.2s;
}

.comment-textarea:focus {
  outline: none;
  border-color: #409eff;
}

.comment-textarea:disabled {
  background-color: #fafafa;
  cursor: not-allowed;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 10px;
  gap: 10px;
}

.login-prompt {
  color: #909399;
  font-size: 14px;
}

.submit-btn {
  padding: 8px 20px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background-color: #66b1ff;
}

.submit-btn:disabled {
  background-color: #c0c4cc;
  cursor: not-allowed;
}

/* 评论列表样式 */
.comment-list {
  margin-top: 30px;
}

.list-title {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
}

.comment-item {
  display: flex;
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid #e0e0e0;
}

.comment-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.comment-avatar {
  margin-right: 15px;
  flex-shrink: 0;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.comment-username {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.comment-time {
  color: #909399;
  font-size: 12px;
}

.comment-text {
  color: #333;
  line-height: 1.6;
  font-size: 14px;
  white-space: pre-wrap;
  word-break: break-word;
}

/* 空评论状态 */
.empty-comments {
  text-align: center;
  padding: 60px 0;
  color: #909399;
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comment-container {
    padding: 15px;
  }
  
  .page-title {
    font-size: 20px;
  }
  
  .comment-form-container {
    padding: 15px;
  }
  
  .comment-item {
    margin-bottom: 20px;
    padding-bottom: 20px;
  }
}
</style>