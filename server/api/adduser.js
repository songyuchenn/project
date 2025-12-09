const sequelize =  require('../models/init.js')
const {User} = require('../models/user.js')
// 同步模型到数据库（开发环境可用，生产环境建议手动建表）
// force: true → 强制删除原有表再重建（慎用！）
// alter: true → 自动修改表结构（开发环境可用）


async function addUser(username,password){
await User.sync({ alter: true });
console.log('模型同步成功');
const user = await User.create({
    username: username,
    password: password,
  });
  console.log('新增用户：', user.toJSON());
}
// 示例：新增数据
module.exports = addUser
