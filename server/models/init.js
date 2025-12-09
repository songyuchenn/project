const { Sequelize } = require('sequelize');

// 初始化 Sequelize 实例
const sequelize = new Sequelize({
  dialect: 'mysql', 
  host: 'localhost', 
  port: 3306, 
  database: 'song', 
  username: 'root', 
  password: 'songyuchen12',
  timezone: '+08:00', 
  logging: false, 
  pool: { 
    max: 5,
    min: 0,
    idle: 10000, 
    acquire: 30000 
  }
});

// 测试连接（可选，验证是否成功）
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('数据库连接成功 ✅');
  } catch (error) {
    console.error('数据库连接失败 ❌：', error);
  }
}
testConnection();

module.exports = sequelize; // 导出实例，供模型/业务代码使用