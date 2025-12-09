const { Comment, ensureTableCreated } = require('../models/comment');

// 获取评论的函数
async function getComment(id, type) {
  try {
    // 确保评论表创建完成（异步任务）
    await ensureTableCreated();
    
    let comments;
    
    if (id) {
      // 如果提供了id，获取特定id的评论
      comments = await Comment.findByPk(id);
      if (!comments) {
        return {
          success: true,
          data: null,
          message: '未找到该评论'
        };
      }
    } else if (type) {
      // 如果提供了type，根据type筛选评论
      comments = await Comment.findAll({
        where: {
          type: type
        }
      });
    } else {
      // 如果没有提供id和type，获取所有评论
      comments = await Comment.findAll();
    }
    
    return {
      success: true,
      data: comments
    };
  } catch (error) {
    console.error('获取评论失败:', error);
    throw error;
  }
}

module.exports = { getComment };