<template>
  <div class="comment-container">
    <h2 class="comment-title">评论区</h2>
    
    <!-- 评论输入区 -->
    <div class="comment-input-section">
      <textarea 
        v-model="commentContent" 
        placeholder="写下你的评论..." 
        class="comment-textarea"
        rows="4"
      ></textarea>
      <button @click="submitComment" class="submit-btn" :disabled="!commentContent.trim()">
        发表评论
      </button>
    </div>
    
    <!-- 评论列表 -->
    <div class="comment-list">
      <h3 class="comment-count">共 {{ comments.length }} 条评论</h3>
      <div v-if="comments.length === 0" class="no-comments">
        <p>暂无评论，快来抢沙发吧！</p>
      </div>
      <div 
        v-for="comment in comments" 
        :key="comment.id"
        class="comment-item"
      >
        <img :src="comment.avatar" alt="用户头像" class="comment-avatar">
        <div class="comment-main">
          <div class="comment-header">
            <span class="comment-author">{{ comment.author }}</span>
            <span class="comment-date">{{ comment.date }}</span>
          </div>
          <div class="comment-content">
            {{ comment.content }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
let url ={
    default:'https://img2.baidu.com/it/u=1678437142,1513009508&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800',
    avatar1:'https://img0.baidu.com/it/u=3814086857,666837260&fm=253&fmt=auto&app=120&f=JPEG?w=500&h=500',
    avatar2:'https://img0.baidu.com/it/u=2147764220,2705188806&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
    avatar3:'https://img2.baidu.com/it/u=861095135,1582223000&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500'
}
// 接收文章ID作为props
const props = defineProps({
  articleId: {
    type: Number,
    required: true
  }
});

// 评论内容
const commentContent = ref('');

// 随机获取头像
const getRandomAvatar = () => {
  const avatarKeys = Object.keys(url).filter(key => key !== 'default');
  const randomKey = avatarKeys[Math.floor(Math.random() * avatarKeys.length)];
  return url[randomKey];
};

// 模拟评论数据
const comments = ref([
  {
    id: 1,
    articleId: 1,
    author: '数码小达人',
    content: '这篇测评写得太详细了，感谢博主分享！',
    date: '2023-10-16 10:30',
    avatar: url.avatar1
  },
  {
    id: 2,
    articleId: 1,
    author: '科技爱好者',
    content: '我也入手了这款手机，拍照确实很惊艳！',
    date: '2023-10-16 11:45',
    avatar: url.avatar2
  },
  {
    id: 3,
    articleId: 2,
    author: '充电焦虑患者',
    content: '这个充电技术太牛了，如果真的能10分钟充满就太好了！',
    date: '2023-10-11 15:20',
    avatar: url.avatar3
  }
]);

// 过滤当前文章的评论
const currentArticleComments = computed(() => {
  return comments.value.filter(comment => comment.articleId === props.articleId);
});

// 提交评论
const submitComment = () => {
  if (!commentContent.value.trim()) return;
  
  const newComment = {
    id: comments.value.length + 1,
    articleId: props.articleId,
    author: '匿名用户',
    content: commentContent.value.trim(),
    date: new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }),
    avatar: getRandomAvatar()
  };
  
  // 添加到评论列表
  comments.value.push(newComment);
  
  // 清空输入框
  commentContent.value = '';
};
</script>

<style scoped>
.comment-container {
  margin-top: 50px;
  background-color: #fff;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.comment-title {
  font-size: 22px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 25px 0;
}

.comment-input-section {
  margin-bottom: 40px;
}

.comment-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  color: #606266;
  resize: vertical;
  box-sizing: border-box;
  margin-bottom: 12px;
  font-family: inherit;
}

.comment-textarea:focus {
  outline: none;
  border-color: #409EFF;
}

.submit-btn {
  display: block;
  margin-left: auto;
  padding: 8px 20px;
  background-color: #409EFF;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background-color: #66b1ff;
}

.submit-btn:disabled {
  background-color: #c6e2ff;
  cursor: not-allowed;
}

.comment-list {
  border-top: 1px solid #ebeef5;
  padding-top: 20px;
}

.comment-count {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  margin: 0 0 20px 0;
}

.no-comments {
  text-align: center;
  padding: 40px 0;
  color: #909399;
}

.comment-item {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.comment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.comment-main {
  flex: 1;
}

.comment-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.comment-author {
  font-weight: 500;
  color: #303133;
  font-size: 15px;
}

.comment-date {
  font-size: 12px;
  color: #909399;
}

.comment-content {
  color: #606266;
  line-height: 1.6;
  font-size: 14px;
  white-space: pre-wrap;
  word-break: break-word;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comment-container {
    padding: 20px;
  }
  
  .comment-title {
    font-size: 20px;
  }
  
  .comment-avatar {
    width: 35px;
    height: 35px;
  }
}
</style>