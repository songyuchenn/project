const { DataTypes } = require('sequelize');
const sequelize = require('./init'); // 引入上面的连接实例

// 定义 Comment 模型（对应 comments 表）
const Comment = sequelize.define('Comment', {
  // 字段配置
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING, // 字符串类型
    allowNull: false // 不允许为空
  },
  comment: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  date: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'comments', 
  createdAt: false,
  updatedAt: false,
  deletedAt: false,
});

// 异步创建评论表
let tableCreated = false;
let tableCreating = false;
let createTablePromise = null;

// 确保评论表创建完成的函数
async function ensureTableCreated() {
  // 如果表已经创建，直接返回
  if (tableCreated) {
    return Promise.resolve();
  }
  
  // 如果表正在创建，等待创建完成
  if (tableCreating) {
    return createTablePromise;
  }
  
  // 开始创建表
  tableCreating = true;
  createTablePromise = new Promise(async (resolve, reject) => {
    try {
      // 使用sync()方法创建表（如果不存在）或更新表结构（alter: true）
      await Comment.sync({ alter: true });
      console.log('评论表创建/更新成功 ✅');
      tableCreated = true;
      resolve();
    } catch (error) {
      console.error('评论表创建失败 ❌：', error);
      reject(error);
    } finally {
      tableCreating = false;
    }
  });
  
  return createTablePromise;
}

module.exports = { Comment, ensureTableCreated };