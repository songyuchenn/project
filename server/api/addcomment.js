const { Comment, ensureTableCreated } = require('../models/comment');

// 添加评论的函数
async function addComment(username, comment, date, type) {
  try {
    // 确保评论表创建完成（异步任务）
    await ensureTableCreated();
    
    // 创建新的评论记录
    const newComment = await Comment.create({
      username: username,
      comment: comment,
      type: type,
      date: date || new Date() // 如果没有提供日期，使用当前日期
    });
    
    return {
      success: true,
      data: newComment
    };
  } catch (error) {
    console.error('添加评论失败:', error);
    throw error;
  }
}

module.exports = { addComment };