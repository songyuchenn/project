const express = require('express');
const router = express.Router();
const { addComment } = require('../api/addcomment');
const { getComment } = require('../api/getcomment');

// POST /api/comment - 创建评论
router.post('/comment', async (req, res) => {
  try {
    const { username, comment, date, type } = req.body;
    const result = await addComment(username, comment, date, type);
    res.status(200).json(result);
  } catch (error) {
    console.error('添加评论失败:', error);
    res.status(500).json({ error: '添加评论失败' });
  }
});

// GET /api/comment - 获取评论
router.get('/comment', async (req, res) => {
  try {
    const { id, type } = req.query;
    const comment = await getComment(id, type);
    res.status(200).json(comment);
  } catch (error) {
    console.error('获取评论失败:', error);
    res.status(500).json({ error: '获取评论失败' });
  }
});

module.exports = router;