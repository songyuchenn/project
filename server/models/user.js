const { DataTypes } = require('sequelize');
const sequelize = require('./init'); // 引入上面的连接实例

// 定义 User 模型（对应 users 表）
const User = sequelize.define('User', {
  // 字段配置
  username: {
    type: DataTypes.STRING, // 字符串类型
    allowNull: false, // 不允许为空
    unique: true // 唯一约束
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
}, {
  tableName: 'users', 
  createdAt:false,
  updatedAt:false,
  deletedAt:false,
});



module.exports = { User };