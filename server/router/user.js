const cookie_parser = require('cookie-parser')
const login = require('../api/login')
async function delay(duration) {
    return new Promise((resove, reject) => {
        setTimeout(() => {
            resove('suc')
        }, duration)
    })
}

const express = require('express');
const addUser = require('../api/addUser')

const router = express.Router();
router.use(express.json())
router.get('/user',async (req,res)=>{
    console.log('收到一个get请求，等一秒后看看我认不认识这个用户')
    await delay(1000)
    if(req.cookies.name){
        if(typeof(req.cookies.name) == 'object'){
            console.log('不认识这个用户')
            res.send(null)
            return
        }
        console.log(req.cookies.name)
        res.send({
            username:req.cookies.name,
            id:'9527'
        })
    }else{
        console.log('不认识这个用户')
        res.send(null)
    }
});
router.delete('/user',async (req,res)=>{
    console.log('我收到一个delete请求，该程序让我删除cookie,但是我等1秒后再删')
    await delay(1000);
    res.cookie('name',{maxAge:0})
    res.send('cookie delete ok')
})
router.post('/user',async (req, res) => {
    console.log('我收到了一个post请求但是我等2秒再给他发消息...嘻嘻')
    await delay(2000);
    console.log(req.body)
   const user = await login(req.body.username,req.body.password) 
    if (user) {
        console.log('suc')
        res.cookie('name',user.dataValues.username,{
            maxAge:360000,
            //httpOnly:true,
            path:'/',
            domain:'localhost',
            secure:false
        })
        res.send({
            username: user.dataValues.username,
            id: '9527'
        })
    }else{
        res.send(null)
    }

    console.log('ok了,消息成功发送');
});
router.post('/adduser',async(req,res)=>{
    await addUser(req.body.username,req.body.password);
          res.cookie('name',req.body.username,{
            maxAge:360000,
            //httpOnly:true,
            path:'/',
            domain:'localhost',
            secure:false
        })
    res.send({username:req.body.username,id:'9527'})
})
module.exports = router;