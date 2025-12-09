<template>
  <div class="news-container">
    <h1>数码测评与资讯</h1>
    
    <div class="news-filters">
      <h2>内容分类</h2>
      <div class="filter-buttons">
        <button 
          v-for="filter in filters" 
          :key="filter.id"
          :class="['filter-btn', { active: activeFilter === filter.id }]"
          @click="activeFilter = filter.id"
        >
          {{ filter.name }}
        </button>
      </div>
    </div>
    
    <div class="news-list">
      <div 
        v-for="news in filteredNews" 
        :key="news.id"
        class="news-item"
      >
        <div class="news-thumbnail">
          <img :src="images[Math.floor(Math.random() * images.length)]" alt="文章缩略图" />
        </div>
        <div class="news-content-wrapper">
          <div class="news-text-content">
            <div class="news-header">
              <div class="news-meta">
                <span class="news-category">{{ news.category }}</span>
                <span class="news-date">{{ formatDate(news.date) }}</span>
              </div>
              <h3 class="news-title">{{ news.title }}</h3>
            </div>
            
            <div class="news-content">
              <p>{{ news.summary }}</p>
            </div>
            
            <div class="news-footer">
              <button class="read-more-btn" @click="readNews(news)">
                阅读全文
                <span class="arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-if="filteredNews.length === 0" class="no-news">
        <p>暂无相关新闻</p>
      </div>
    </div>
    

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

// 导入图片
import img1 from '../assets/img/img1.webp';
import img2 from '../assets/img/img2.webp';
import img3 from '../assets/img/img3.webp';
import img4 from '../assets/img/img4.webp';
import img5 from '../assets/img/img5.jpg';
import img6 from '../assets/img/img6.webp'

// 图片数组
const images = [img1, img2, img3, img4,img5,img6];

const router = useRouter();

// 内容分类过滤器
const filters = [
  { id: 'all', name: '全部内容' },
  { id: 'review', name: '手机测评' },
  { id: 'news', name: '数码资讯' },
  { id: 'tips', name: '使用技巧' }
];

// 当前激活的过滤器
const activeFilter = ref('all');

// 模拟新闻数据
const newsList = ref([
  {
    id: 1,
    title: '【首发测评】某旗舰机体验三天，这几点太惊艳了！',
    summary: '拿到最新旗舰机三天了，从性能到拍照都深度体验了一把，有些功能真的超出预期，今天就来跟大家聊聊我的真实感受。',
    content: '兄弟们！我手上的这部最新旗舰机已经玩了三天三夜，今天必须给你们好好唠唠！首先是性能，骁龙8 Gen 3处理器果然名不虚传，玩原神最高画质居然能稳定在60帧以上，发热控制也比上一代好太多了。拍照方面更是惊喜，尤其是夜景模式，直接把黑夜拍成白天，细节保留得特别好。最让我意外的是充电速度，120W有线快充真的是"充电5分钟，通话两小时"的真实写照。不过也有小遗憾，就是电池续航在重度使用下只能坚持一天。总的来说，这台手机绝对是今年的机皇有力竞争者！',
    category: '手机测评',
    date: '2023-10-15'
  },
  {
    id: 2,
    title: '惊了！最新充电技术10分钟充满，这才是未来啊',
    summary: '刚看到一个炸裂的消息，某厂新研发的充电技术居然能10分钟充满5000mAh电池，这要是普及了，谁还会有续航焦虑？',
    content: '家人们！今天刷到一个超级震撼的消息，某国产厂商宣布研发出了全新的快充技术，10分钟就能充满5000mAh的电池！这是什么概念？也就是说，你早上起来刷牙洗脸的时间，手机就能从0充到100%。据了解，这项技术采用了新的电池材料和充电协议，不仅充电快，而且对电池寿命的影响也比传统快充小很多。如果这项技术明年能正式商用，那真的是要彻底改变我们的使用习惯了。以后出门再也不用带充电宝，再也不用到处找充电插座了，想想都觉得爽！',
    category: '数码资讯',
    date: '2023-10-10'
  },
  {
    id: 3,
    title: '本周数码圈大事汇总：苹果发布会、华为新平板...',
    summary: '最近数码圈真的太热闹了，苹果秋季发布会、华为新平板发布、折叠屏手机大降价，今天就给大家盘点一下本周的数码大事。',
    content: `Hello大家好，我是你们的数码搬运工！本周数码圈可谓是精彩纷呈，让我来给大家快速梳理一下：
1. 苹果秋季发布会：iPhone 15系列正式发布，最大亮点是Type-C接口终于来了，还有A17 Pro芯片的性能提升也很明显。
2. 华为MatePad Pro 13.2英寸发布：全球首款柔性OLED平板，轻薄的设计和强大的性能让人眼前一亮。
3. 折叠屏手机集体降价：多家厂商的折叠屏手机都开始降价促销，最高降幅达到3000元，现在入手折叠屏的好时机来了。
4. 骁龙8 Gen 3跑分曝光：性能相比上一代提升了25%，GPU性能提升更是达到了40%，游戏玩家有福了。

以上就是本周的数码大事，大家最关注哪一个呢？欢迎在评论区留言讨论！`,
    category: '数码资讯',
    date: '2023-10-08'
  },
  {
    id: 4,
    title: '用了三个月折叠屏，我想说这些优缺点',
    summary: '从三星到华为，我前后用了三款折叠屏手机，今天就来跟大家分享一下折叠屏的真实体验，优点缺点都不藏着掖着。',
    content: `作为一个折叠屏爱好者，我先后使用了三星Z Fold 4、华为Mate X3和OPPO Find N2，今天就来给大家说说折叠屏手机的真实体验。

优点：
1. 大屏体验真的爽：无论是看视频、玩游戏还是办公，大屏带来的沉浸感是普通手机无法比拟的。
2. 便携性不错：现在的折叠屏已经做得很轻薄了，揣在口袋里完全没问题。
3. 科技感满满：拿出来折叠展开的瞬间，回头率绝对100%。

缺点：
1. 价格还是偏高：旗舰折叠屏普遍都在1万元以上，还是有点贵。
2. 屏幕折痕：虽然比第一代好多了，但还是能看出来折痕。
3. 厚重感：相比普通手机，折叠屏还是显得有点厚重。

总的来说，如果你是一个科技爱好者，预算充足，折叠屏绝对值得一试；但如果追求性价比，可能还是普通旗舰机更合适。`,
    category: '手机测评',
    date: '2023-10-05'
  },
  {
    id: 5,
    title: '手机拍照技巧：这三个设置打开，拍照直接变专业',
    summary: '很多人用手机拍照总觉得不如别人，其实不是你的手机不行，而是你没有打开这些隐藏设置！今天就教大家三个拍照小技巧。',
    content: `大家好，我是你们的摄影小助手！很多粉丝问我为什么同样的手机，我拍出来的照片总是比他们的好看。其实秘诀很简单，就是要善用手机相机里的隐藏功能。今天就教大家三个超级实用的拍照技巧：

1. 打开RAW格式：这个格式能保存更多的细节，后期修图空间更大。在相机设置里找到"格式"选项，开启RAW+JPEG模式。

2. 调整白平衡：不要总是用自动白平衡，根据场景手动调整，可以让照片的色调更准确。比如拍美食时，把白平衡调暖一点，食物会看起来更诱人。

3. 使用专业模式：专业模式里可以手动调整快门速度、ISO和对焦，对于拍摄运动场景或者夜景非常有用。比如拍流水时，减慢快门速度，可以拍出丝滑的效果。

学会这三个技巧，你的手机拍照水平绝对会提升一个档次！快去试试吧，记得把成果分享给我看哦～`,
    category: '使用技巧',
    date: '2023-10-01'
  }
]);

// 计算过滤后的新闻列表
const filteredNews = computed(() => {
  if (activeFilter.value === 'all') {
    return newsList.value;
  }
  return newsList.value.filter(news => {
    const categoryMap = {
      'review': '手机测评',
      'news': '数码资讯',
      'tips': '使用技巧'
    };
    return news.category === categoryMap[activeFilter.value];
  });
});



// 阅读新闻详情
const readNews = (news) => {
  router.push({ path: `/detail/${news.id}` });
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
</script>

<style scoped>
.news-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.news-container h1 {
  color: #303133;
  margin-bottom: 40px;
  font-size: 32px;
  text-align: center;
  position: relative;
}

.news-container h1::after {
  content: '';
  display: block;
  width: 100px;
  height: 4px;
  background: linear-gradient(90deg, #409EFF, #67C23A);
  margin: 20px auto 0;
  border-radius: 2px;
}

.news-filters {
  margin-bottom: 40px;
  background-color: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.news-filters h2 {
  color: #303133;
  margin-bottom: 20px;
  font-size: 20px;
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 15px;
}

.filter-btn {
  padding: 10px 24px;
  border: 2px solid #e4e7ed;
  border-radius: 30px;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 16px;
  font-weight: 500;
  color: #606266;
}

.filter-btn:hover {
  border-color: #409EFF;
  color: #409EFF;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
}

.filter-btn.active {
  background: linear-gradient(90deg, #409EFF, #67C23A);
  color: #fff;
  border-color: transparent;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.news-item {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.1);
  padding: 25px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: row;
  gap: 25px;
  align-items: flex-start;
  border-left: 4px solid transparent;
}

.news-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  border-left-color: #409EFF;
}

.news-content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1;
}

.news-text-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.news-thumbnail {
  width: 250px;
  height: 180px;
  overflow: hidden;
  border-radius: 8px;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.news-item:hover .news-thumbnail {
  transform: scale(1.05);
}

.news-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-header {
  margin-bottom: 0;
}

.news-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
  font-size: 14px;
  align-items: center;
}

.news-category {
  background: linear-gradient(90deg, #409EFF, #67C23A);
  color: #fff;
  padding: 6px 12px;
  border-radius: 15px;
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.news-date {
  color: #909399;
  display: flex;
  align-items: center;
  gap: 5px;
}

.news-date::before {
  content: '📅';
}

.news-title {
  font-size: 24px;
  font-weight: 700;
  color: #303133;
  margin: 0;
  line-height: 1.4;
  transition: color 0.3s ease;
}

.news-item:hover .news-title {
  color: #409EFF;
}

.news-content {
  color: #606266;
  line-height: 1.8;
  margin-bottom: 0;
  font-size: 16px;
}

.news-footer {
  text-align: right;
  margin-top: 15px;
}

.read-more-btn {
  background: linear-gradient(90deg, #409EFF, #67C23A);
  border: none;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: 600;
}

.read-more-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(64, 158, 255, 0.4);
}

.read-more-btn .arrow {
  font-size: 16px;
  transition: transform 0.3s ease;
}

.read-more-btn:hover .arrow {
  transform: translateX(5px);
}

.no-news {
  text-align: center;
  padding: 80px 20px;
  color: #909399;
  font-size: 18px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .news-item {
    flex-direction: column;
    align-items: stretch;
  }
  
  .news-thumbnail {
    width: 100%;
    height: 200px;
  }
  
  .news-title {
    font-size: 20px;
  }
  
  .news-container h1 {
    font-size: 28px;
  }
  
  .filter-btn {
    padding: 8px 20px;
    font-size: 14px;
  }
}


</style>