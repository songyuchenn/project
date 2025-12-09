<template>
  <div class="detail-container">
    <button class="back-btn" @click="goBack">
      <span class="arrow">←</span> 返回列表
    </button>
    
    <div v-if="article" class="article-detail">
      <div class="article-header">
        <div class="article-meta">
          <span class="article-category">{{ article.category }}</span>
          <span class="article-date">{{ formatDate(article.date) }}</span>
        </div>
        <h1 class="article-title">{{ article.title }}</h1>
      </div>
      
      <div class="article-content">
        <div v-html="article.content"></div>
      </div>
      
      <!-- 评论组件 -->
      <Comment :article-id="article.id" />
    </div>
    
    <div v-else class="loading">
      <p>加载中...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Comment from '../components/comment.vue';

const route = useRoute();
const router = useRouter();

// 模拟新闻数据（包含HTML内容）
const newsList = ref([
  {
    id: 1,
    title: '【首发测评】某旗舰机体验三天，这几点太惊艳了！',
    summary: '拿到最新旗舰机三天了，从性能到拍照都深度体验了一把，有些功能真的超出预期，今天就来跟大家聊聊我的真实感受。',
    content: '<h2>【首发测评】某旗舰机体验三天，这几点太惊艳了！</h2><p>兄弟们！我手上的这部最新旗舰机已经玩了三天三夜，今天必须给你们好好唠唠！</p><h3>性能表现：骁龙8 Gen 3果然名不虚传</h3><p>首先是性能，骁龙8 Gen 3处理器果然名不虚传，玩原神最高画质居然能稳定在60帧以上，发热控制也比上一代好太多了。</p><h3>拍照体验：夜景模式直接把黑夜拍成白天</h3><p>拍照方面更是惊喜，尤其是夜景模式，直接把黑夜拍成白天，细节保留得特别好。</p><h3>充电速度：120W有线快充太香了</h3><p>最让我意外的是充电速度，120W有线快充真的是"充电5分钟，通话两小时"的真实写照。</p><h3>小遗憾：续航有待提升</h3><p>不过也有小遗憾，就是电池续航在重度使用下只能坚持一天。</p><p>总的来说，这台手机绝对是今年的机皇有力竞争者！</p>',
    category: '手机测评',
    date: '2023-10-15'
  },
  {
    id: 2,
    title: '惊了！最新充电技术10分钟充满，这才是未来啊',
    summary: '刚看到一个炸裂的消息，某厂新研发的充电技术居然能10分钟充满5000mAh电池，这要是普及了，谁还会有续航焦虑？',
    content: '<h2>惊了！最新充电技术10分钟充满，这才是未来啊</h2><p>家人们！今天刷到一个超级震撼的消息，某国产厂商宣布研发出了全新的快充技术，10分钟就能充满5000mAh的电池！</p><h3>这是什么概念？</h3><p>也就是说，你早上起来刷牙洗脸的时间，手机就能从0充到100%。</p><h3>技术原理</h3><p>据了解，这项技术采用了新的电池材料和充电协议，不仅充电快，而且对电池寿命的影响也比传统快充小很多。</p><h3>未来展望</h3><p>如果这项技术明年能正式商用，那真的是要彻底改变我们的使用习惯了。以后出门再也不用带充电宝，再也不用到处找充电插座了，想想都觉得爽！</p>',
    category: '数码资讯',
    date: '2023-10-10'
  },
  {
    id: 3,
    title: '本周数码圈大事汇总：苹果发布会、华为新平板...',
    summary: '最近数码圈真的太热闹了，苹果秋季发布会、华为新平板发布、折叠屏手机大降价，今天就给大家盘点一下本周的数码大事。',
    content: '<h2>本周数码圈大事汇总：苹果发布会、华为新平板...</h2><p>Hello大家好，我是你们的数码搬运工！本周数码圈可谓是精彩纷呈，让我来给大家快速梳理一下：</p><h3>1. 苹果秋季发布会</h3><p>iPhone 15系列正式发布，最大亮点是Type-C接口终于来了，还有A17 Pro芯片的性能提升也很明显。</p><h3>2. 华为MatePad Pro 13.2英寸发布</h3><p>全球首款柔性OLED平板，轻薄的设计和强大的性能让人眼前一亮。</p><h3>3. 折叠屏手机集体降价</h3><p>多家厂商的折叠屏手机都开始降价促销，最高降幅达到3000元，现在入手折叠屏的好时机来了。</p><h3>4. 骁龙8 Gen 3跑分曝光</h3><p>性能相比上一代提升了25%，GPU性能提升更是达到了40%，游戏玩家有福了。</p><p>以上就是本周的数码大事，大家最关注哪一个呢？欢迎在评论区留言讨论！</p>',
    category: '数码资讯',
    date: '2023-10-08'
  },
  {
    id: 4,
    title: '用了三个月折叠屏，我想说这些优缺点',
    summary: '从三星到华为，我前后用了三款折叠屏手机，今天就来跟大家分享一下折叠屏的真实体验，优点缺点都不藏着掖着。',
    content: '<h2>用了三个月折叠屏，我想说这些优缺点</h2><p>作为一个折叠屏爱好者，我先后使用了三星Z Fold 4、华为Mate X3和OPPO Find N2，今天就来给大家说说折叠屏手机的真实体验。</p><h3>优点：</h3><ul><li><strong>大屏体验真的爽：</strong>无论是看视频、玩游戏还是办公，大屏带来的沉浸感是普通手机无法比拟的。</li><li><strong>便携性不错：</strong>现在的折叠屏已经做得很轻薄了，揣在口袋里完全没问题。</li><li><strong>科技感满满：</strong>拿出来折叠展开的瞬间，回头率绝对100%。</li></ul><h3>缺点：</h3><ul><li><strong>价格还是偏高：</strong>旗舰折叠屏普遍都在1万元以上，还是有点贵。</li><li><strong>屏幕折痕：</strong>虽然比第一代好多了，但还是能看出来折痕。</li><li><strong>厚重感：</strong>相比普通手机，折叠屏还是显得有点厚重。</li></ul><p>总的来说，如果你是一个科技爱好者，预算充足，折叠屏绝对值得一试；但如果追求性价比，可能还是普通旗舰机更合适。</p>',
    category: '手机测评',
    date: '2023-10-05'
  },
  {
    id: 5,
    title: '手机拍照技巧：这三个设置打开，拍照直接变专业',
    summary: '很多人用手机拍照总觉得不如别人，其实不是你的手机不行，而是你没有打开这些隐藏设置！今天就教大家三个拍照小技巧。',
    content: '<h2>手机拍照技巧：这三个设置打开，拍照直接变专业</h2><p>大家好，我是你们的摄影小助手！很多粉丝问我为什么同样的手机，我拍出来的照片总是比他们的好看。其实秘诀很简单，就是要善用手机相机里的隐藏功能。今天就教大家三个超级实用的拍照技巧：</p><h3>1. 打开RAW格式</h3><p>这个格式能保存更多的细节，后期修图空间更大。在相机设置里找到"格式"选项，开启RAW+JPEG模式。</p><h3>2. 调整白平衡</h3><p>不要总是用自动白平衡，根据场景手动调整，可以让照片的色调更准确。比如拍美食时，把白平衡调暖一点，食物会看起来更诱人。</p><h3>3. 使用专业模式</h3><p>专业模式里可以手动调整快门速度、ISO和对焦，对于拍摄运动场景或者夜景非常有用。比如拍流水时，减慢快门速度，可以拍出丝滑的效果。</p><p>学会这三个技巧，你的手机拍照水平绝对会提升一个档次！快去试试吧，记得把成果分享给我看哦～</p>',
    category: '使用技巧',
    date: '2023-10-01'
  }
]);

const article = ref(null);

// 获取文章详情
const getArticleDetail = () => {
  const articleId = Number(route.params.id);
  article.value = newsList.value.find(item => item.id === articleId) || null;
};

// 返回列表页
const goBack = () => {
  router.push('/news');
};

// 格式化日期
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// 组件挂载时获取文章详情
onMounted(() => {
  getArticleDetail();
});
</script>

<style scoped>
.detail-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  color: #606266;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
}

.back-btn:hover {
  border-color: #409EFF;
  color: #409EFF;
}

.arrow {
  font-size: 16px;
}

.article-detail {
  background-color: #fff;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.article-header {
  margin-bottom: 30px;
}

.article-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  font-size: 14px;
}

.article-category {
  background-color: #ecf5ff;
  color: #409EFF;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: 500;
}

.article-date {
  color: #909399;
}

.article-title {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin: 0;
  line-height: 1.4;
}

.article-content {
  color: #606266;
  line-height: 1.8;
  font-size: 16px;
}

.article-content p {
  margin-bottom: 20px;
}

.article-content h2 {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
  margin: 30px 0 20px 0;
}

.article-content h3 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin: 25px 0 15px 0;
}

.article-content ul,
.article-content ol {
  margin: 0 0 20px 20px;
  padding: 0;
}

.article-content li {
  margin-bottom: 8px;
}

.article-content ul li {
  list-style-type: disc;
}

.article-content ol li {
  list-style-type: decimal;
}

.loading {
  text-align: center;
  padding: 50px;
  color: #909399;
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .detail-container {
    padding: 15px;
  }
  
  .article-detail {
    padding: 20px;
  }
  
  .article-title {
    font-size: 24px;
  }
}
</style>