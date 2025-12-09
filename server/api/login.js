const {User} = require('../models/user');
async function getUser(username,password){
    const user = await User.findOne({
    where: { username: username,password:password },
  });
  console.log(user)
  if(user){
    return user
  }else{
    return null
  }
}
module.exports = getUser